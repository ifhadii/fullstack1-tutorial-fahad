from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 8) Energy Point Rules
# ----------------------
class EnergyPointRule(Base):
    __tablename__ = 'energy_point_rules'

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(200), nullable=False)
    reference_doctype = Column(String(200))
    document_event = Column(String(50))
    condition_text = Column(Text)
    points = Column(Integer, default=0)
    multiplier_field = Column(String(200))
    max_points = Column(Integer)
    apply_only_once = Column(Boolean, default=False)
    created_by = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "reference_doctype": self.reference_doctype,
            "document_event": self.document_event,
            "condition_text": self.condition_text,
            "points": self.points,
            "multiplier_field": self.multiplier_field,
            "max_points": self.max_points,
            "apply_only_once": self.apply_only_once,
            "created_by": self.created_by,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }
