"""SQLAlchemy models package initialization."""

from core.db import Base

# Import all models here so Alembic and SQLAlchemy discover them
from .user import User
from .department import Department
from .designation import Designation
from .appraisal_template import AppraisalTemplate
from .appraisal_kra import AppraisalKRA
from .appraisal import Appraisal
from .appraisal_score import AppraisalScore
from .energy_point_rule import EnergyPointRule
from .energy_point_log import EnergyPointLog
from .energy_point_settings import EnergyPointSettings
from .review import Review
from .role import Role
from .user_role import UserRole
from .skill import Skill
from .user_skill import UserSkill
from .certification import Certification
from .user_certification import UserCertification
