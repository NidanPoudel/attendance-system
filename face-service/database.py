"""Async SQLite database connection and query helpers."""

import json
import logging
from typing import Optional

import aiosqlite
import numpy as np

import config

logger = logging.getLogger(__name__)

_db_path: str = config.DB_PATH


def _l2_normalize(vec: np.ndarray) -> np.ndarray:
    """L2-normalize a vector so cosine similarity reduces to dot product."""
    norm = np.linalg.norm(vec)
    if norm > 0:
        return vec / norm
    return vec


async def create_pool(*args, **kwargs):
    """No-op: SQLite uses per-query connections, not a pool.

    Kept for API compatibility with the original MySQL-based version.
    Verifies the DB file is accessible on startup.
    """
    async with aiosqlite.connect(_db_path) as db:
        await db.execute("PRAGMA foreign_keys = ON")
        await db.execute("PRAGMA journal_mode = WAL")
    logger.info("SQLite database connection verified: %s", _db_path)


async def close_pool():
    """No-op: aiosqlite connections are short-lived per query."""
    logger.info("SQLite database shutdown")


async def get_embeddings_by_station(station_id: int) -> list[tuple[int, np.ndarray]]:
    """Load all face embeddings for personnel at the given station.

    Returns a list of (personnel_id, embedding_vector) tuples.
    """
    results: list[tuple[int, np.ndarray]] = []

    async with aiosqlite.connect(_db_path) as db:
        await db.execute("PRAGMA foreign_keys = ON")
        db.row_factory = aiosqlite.Row

        if station_id == 0:
            cursor = await db.execute(
                """
                SELECT fe.personnel_id, fe.embedding
                FROM face_embeddings fe
                JOIN personnel p ON p.id = fe.personnel_id
                WHERE p.is_active = 1
                """
            )
        else:
            cursor = await db.execute(
                """
                SELECT fe.personnel_id, fe.embedding
                FROM face_embeddings fe
                JOIN personnel p ON p.id = fe.personnel_id
                WHERE p.station_id = ?
                  AND p.is_active = 1
                """,
                (station_id,),
            )

        rows = await cursor.fetchall()
        for row in rows:
            personnel_id = row["personnel_id"]
            embedding_json = row["embedding"]
            try:
                raw = (
                    embedding_json
                    if isinstance(embedding_json, str)
                    else json.dumps(embedding_json)
                )
                vec = np.array(json.loads(raw), dtype=np.float32)
                if vec.size > 0:
                    results.append((personnel_id, _l2_normalize(vec)))
            except (json.JSONDecodeError, ValueError, TypeError) as exc:
                logger.warning(
                    "Skipping bad face_embeddings row for personnel %s: %s",
                    personnel_id,
                    exc,
                )

    logger.info("Loaded %d embeddings for station %d", len(results), station_id)
    return results


async def save_embeddings(personnel_id: int, embeddings: list[np.ndarray]) -> None:
    """Persist 512-dim embeddings into the ``face_embeddings`` table."""
    async with aiosqlite.connect(_db_path) as db:
        await db.execute("PRAGMA foreign_keys = ON")
        for emb in embeddings:
            emb_json = json.dumps(emb.tolist())
            await db.execute(
                """
                INSERT INTO face_embeddings (personnel_id, embedding, created_at)
                VALUES (?, ?, datetime('now'))
                """,
                (personnel_id, emb_json),
            )
        await db.commit()
    logger.info("Saved %d embeddings for personnel %d", len(embeddings), personnel_id)
