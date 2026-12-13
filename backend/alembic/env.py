from logging.config import fileConfig
from sqlalchemy import engine_from_config
from sqlalchemy import metadata

from alembic import context

# this is the Alembic Config object, which provides
# access to the values within the .ini file in use.
config = context.config

# Interpret the config file for logging.
# This line sets up loggers basically.
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# add developer egg to path so app.core.database.Base is importable
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

# from app.core.config import settings
# from app.core.database import Base

# Set target metadata for 'autogenerate'
target_metadata = None

other_config = None