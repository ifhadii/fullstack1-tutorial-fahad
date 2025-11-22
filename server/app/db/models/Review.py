from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 11) Reviews
# ----------------------
class Review(Base):
    __tablename__ = 'reviews'

    id = Column(Integer, primary_key=True, autoincrement=True)
    reviewer_id = Column(Integer, nullable=False)
    reviewee_id = Column(Integer, nullable=False)
    points = Column(Integer, nullable=False)
    is_appreciation = Column(Boolean, default=True)
    note = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "reviewer_id": self.reviewer_id,
            "reviewee_id": self.reviewee_id,
            "points": self.points,
            "is_appreciation": self.is_appreciation,
            "note": self.note,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

