from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 10) Energy Point Settings
# ----------------------
class EnergyPointSettings(Base):
    __tablename__ = 'energy_point_settings'

    id = Column(Integer, primary_key=True, default=1)
    enabled = Column(Boolean, default=False)
    allow_peer_reviews = Column(Boolean, default=False)
    default_review_points = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "enabled": self.enabled,
            "allow_peer_reviews": self.allow_peer_reviews,
            "default_review_points": self.default_review_points,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }

