from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 5) KRAs
# ----------------------
class AppraisalKRA(Base):
    __tablename__ = 'appraisal_kras'

    id = Column(Integer, primary_key=True, autoincrement=True)
    template_id = Column(Integer, ForeignKey('appraisal_templates.id', ondelete='CASCADE'), nullable=False)
    kra_name = Column(String(255), nullable=False)
    weightage = Column(DECIMAL(5, 2), nullable=False)
    description = Column(Text)

    template = relationship('AppraisalTemplate', back_populates='kras')

    def to_dict(self):
        return {
            "id": self.id,
            "template_id": self.template_id,
            "kra_name": self.kra_name,
            "weightage": float(self.weightage),
            "description": self.description
        }
