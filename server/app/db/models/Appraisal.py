from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 6) Appraisals
# ----------------------
class Appraisal(Base):
    __tablename__ = 'appraisals'

    id = Column(Integer, primary_key=True, autoincrement=True)
    template_id = Column(Integer, ForeignKey('appraisal_templates.id', ondelete='SET NULL'), nullable=False)
    employee_id = Column(Integer, nullable=False)
    evaluator_id = Column(Integer)
    date_from = Column(Date)
    date_to = Column(Date)
    status = Column(String(50), default='Draft')
    total_score = Column(DECIMAL(6, 2), default=0)
    remarks = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    template = relationship('AppraisalTemplate')
    scores = relationship('AppraisalScore', back_populates='appraisal')

    def to_dict(self):
        return {
            "id": self.id,
            "template_id": self.template_id,
            "employee_id": self.employee_id,
            "evaluator_id": self.evaluator_id,
            "date_from": self.date_from.isoformat() if self.date_from else None,
            "date_to": self.date_to.isoformat() if self.date_to else None,
            "status": self.status,
            "total_score": float(self.total_score) if self.total_score else 0,
            "remarks": self.remarks,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }
