from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 4) Appraisal Templates
# ----------------------
class AppraisalTemplate(Base):
    __tablename__ = 'appraisal_templates'

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(200), nullable=False)
    designation_id = Column(Integer, ForeignKey('designations.id', ondelete='SET NULL'))
    description = Column(Text)
    created_by = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)

    designation = relationship('Designation')
    kras = relationship('AppraisalKRA', back_populates='template')

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "designation_id": self.designation_id,
            "description": self.description,
            "created_by": self.created_by,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }
