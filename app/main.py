"""
Main Flask application routes
"""

from flask import Blueprint, render_template, request, jsonify, flash, redirect, url_for
from werkzeug.utils import secure_filename
import os
from app.scanner import AccessibilityScanner
from app.report_generator import ReportGenerator

bp = Blueprint('main', __name__)

ALLOWED_EXTENSIONS = {'html', 'htm'}

def allowed_file(filename):
    """Check if file extension is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@bp.route('/')
def index():
    """Home page with scan options"""
    return render_template('index.html')

@bp.route('/scan/url', methods=['POST'])
def scan_url():
    """Scan a URL for accessibility issues"""
    data = request.get_json()
    url = data.get('url', '').strip()
    
    if not url:
        return jsonify({'success': False, 'error': 'URL is required'}), 400
    
    # Initialize scanner
    scanner = AccessibilityScanner()
    
    # Scan the URL
    results = scanner.scan_url(url)
    
    if not results.get('success'):
        return jsonify(results), 400
    
    # Generate compliance score
    compliance = scanner.get_wcag_compliance_score(results['statistics'])
    results['compliance'] = compliance
    
    # Generate summary
    summary = ReportGenerator.generate_summary(results)
    results['summary'] = summary
    
    # Generate recommendations
    recommendations = ReportGenerator.generate_recommendations(results['categorized'])
    results['recommendations'] = recommendations
    
    # Generate WCAG breakdown
    wcag_breakdown = ReportGenerator.generate_wcag_breakdown(results['issues'])
    results['wcag_breakdown'] = wcag_breakdown
    
    return jsonify(results)

@bp.route('/scan/file', methods=['POST'])
def scan_file():
    """Scan an uploaded HTML file for accessibility issues"""
    if 'file' not in request.files:
        return jsonify({'success': False, 'error': 'No file provided'}), 400
    
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({'success': False, 'error': 'No file selected'}), 400
    
    if not allowed_file(file.filename):
        return jsonify({'success': False, 'error': 'Invalid file type. Only HTML files are allowed.'}), 400
    
    try:
        # Read file content
        html_content = file.read().decode('utf-8')
        
        # Initialize scanner
        scanner = AccessibilityScanner()
        
        # Scan the HTML content
        results = scanner.scan_html(html_content, url=f"uploaded:{file.filename}")
        
        if not results.get('success'):
            return jsonify(results), 400
        
        # Generate compliance score
        compliance = scanner.get_wcag_compliance_score(results['statistics'])
        results['compliance'] = compliance
        
        # Generate summary
        summary = ReportGenerator.generate_summary(results)
        results['summary'] = summary
        
        # Generate recommendations
        recommendations = ReportGenerator.generate_recommendations(results['categorized'])
        results['recommendations'] = recommendations
        
        # Generate WCAG breakdown
        wcag_breakdown = ReportGenerator.generate_wcag_breakdown(results['issues'])
        results['wcag_breakdown'] = wcag_breakdown
        
        return jsonify(results)
        
    except Exception as e:
        return jsonify({'success': False, 'error': f'Error processing file: {str(e)}'}), 500

@bp.route('/about')
def about():
    """About page"""
    return render_template('about.html')

@bp.route('/help')
def help():
    """Help page"""
    return render_template('help.html')
