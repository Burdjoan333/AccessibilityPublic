"""Checkers package initialization."""

from .contrast_checker import ContrastChecker
from .html_checker import HTMLChecker
from .alt_text_checker import AltTextChecker

__all__ = ['ContrastChecker', 'HTMLChecker', 'AltTextChecker']
