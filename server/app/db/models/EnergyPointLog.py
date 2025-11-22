from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 9) Energy Point Log
# ----------------------
class EnergyPointLog(Base):
    __tablename__ = 'energy_point_log'

    id = Column(Integer, primary_key=True, autoincrement=True)
    rule_id = Column(Integer, ForeignKey('energy_point_rules.id', ondelete='SET NULL'))
    user_id = Column(Integer, nullable=False)
    assigned_by = Column(Integer)
    reference_doctype = Column(String(200))
    reference_name = Column(String(200))
    points = Column(Integer, nullable=False)
    multiplier_value = Column(DECIMAL(12, 4))
    created_at = Column(DateTime, default=datetime.utcnow)

    rule = relationship('EnergyPointRule')

    def to_dict(self):
        return {
            "id": self.id,
            "rule_id": self.rule_id,
            "user_id": self.user_id,
            "assigned_by": self.assigned_by,
            "reference_doctype": self.reference_doctype,
            "reference_name": self.reference_name,
            "points": self.points,
            "multiplier_value": float(self.multiplier_value) if self.multiplier_value else None,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

