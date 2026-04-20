from datetime import datetime, timezone
from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models import Task, TaskStatus, User
from app.schemas import StatsSummary, TaskOut

router = APIRouter(prefix="/statisztika", tags=["Statisztika"])


@router.get("/osszefoglalo", response_model=StatsSummary)
async def get_stats_summary(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Task).where(Task.user_id == current_user.id))
    tasks = result.scalars().all()

    now = datetime.now(timezone.utc)
    return StatsSummary(
        total=len(tasks),
        teendo=sum(1 for t in tasks if t.status == TaskStatus.teendo),
        folyamatban=sum(1 for t in tasks if t.status == TaskStatus.folyamatban),
        kesz=sum(1 for t in tasks if t.status == TaskStatus.kesz),
        magasPrioritas=sum(1 for t in tasks if t.priority.value == "magas"),
        lejart=sum(
            1
            for t in tasks
            if t.due_date and t.due_date.replace(tzinfo=timezone.utc) < now and t.status != TaskStatus.kesz
        ),
    )


@router.get("/legutobbi", response_model=List[TaskOut])
async def get_recent_activity(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Task)
        .where(Task.user_id == current_user.id)
        .order_by(Task.updated_at.desc())
        .limit(10)
    )
    tasks = result.scalars().all()
    return [TaskOut.from_orm_task(t) for t in tasks]
