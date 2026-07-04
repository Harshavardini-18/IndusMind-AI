from flask import Blueprint, send_file
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle
)
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.units import inch
from datetime import datetime

from services.analysis_store import get_analysis

report_bp = Blueprint("report", __name__)


@report_bp.route("/report", methods=["GET"])
def generate_report():

    analysis = get_analysis()

    pdf_file = "AI_Report.pdf"

    styles = getSampleStyleSheet()

    title_style = styles["Title"]
    title_style.alignment = TA_CENTER

    heading = styles["Heading2"]
    normal = styles["BodyText"]

    doc = SimpleDocTemplate(
        pdf_file,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40
    )

    story = []

    # ===================================================
    # HEADER
    # ===================================================

    story.append(Paragraph("🏭 <b>IndusMind AI</b>", title_style))
    story.append(Paragraph("Industrial Knowledge Intelligence Report", heading))
    story.append(Spacer(1, 0.25 * inch))

    story.append(
        Paragraph(
            f"<b>Generated On:</b> {datetime.now().strftime('%d-%m-%Y %I:%M %p')}",
            normal,
        )
    )

    story.append(
        Paragraph(
            f"<b>Document:</b> {analysis.get('filename','N/A')}",
            normal,
        )
    )

    story.append(
        Paragraph(
            f"<b>Characters:</b> {analysis.get('characters','N/A')}",
            normal,
        )
    )

    story.append(Spacer(1, 0.30 * inch))

    # ===================================================
    # SUMMARY
    # ===================================================

    story.append(Paragraph("<b>Executive Summary</b>", heading))
    story.append(
        Paragraph(
            analysis.get("summary", "No Summary Available."),
            normal,
        )
    )

    story.append(Spacer(1, 0.30 * inch))

    # ===================================================
    # KNOWLEDGE GRAPH
    # ===================================================

    story.append(Paragraph("<b>Knowledge Graph</b>", heading))

    kg = analysis.get("knowledge_graph", {})

    maintenance = kg.get("maintenance", [])
    equipment = kg.get("equipment", [])
    dates = kg.get("dates", [])

    story.append(Paragraph("<b>Maintenance Keywords</b>", normal))

    if maintenance:
        for item in maintenance:
            story.append(Paragraph(f"• {item}", normal))
    else:
        story.append(Paragraph("No maintenance keywords detected.", normal))

    story.append(Spacer(1, 0.10 * inch))

    story.append(Paragraph("<b>Equipment</b>", normal))

    if equipment:
        for item in equipment:
            story.append(Paragraph(f"• {item}", normal))
    else:
        story.append(Paragraph("No equipment detected.", normal))

    story.append(Spacer(1, 0.10 * inch))

    story.append(Paragraph("<b>Dates</b>", normal))

    if dates:
        for item in dates:
            story.append(Paragraph(f"• {item}", normal))
    else:
        story.append(Paragraph("No dates detected.", normal))

    story.append(Spacer(1, 0.30 * inch))

    # ===================================================
    # MAINTENANCE
    # ===================================================

    story.append(Paragraph("<b>Maintenance Intelligence</b>", heading))

    maintenance_data = analysis.get("maintenance", [])

    if maintenance_data:

        table_data = [["Issue", "Priority", "Recommendation"]]

        for item in maintenance_data:
            table_data.append([
                item.get("issue", ""),
                item.get("priority", ""),
                item.get("recommendation", "")
            ])

        table = Table(table_data, colWidths=[130, 70, 230])

        table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#2563EB")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("GRID", (0, 0), (-1, -1), 1, colors.grey),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("BACKGROUND", (0, 1), (-1, -1), colors.whitesmoke),
            ("BOTTOMPADDING", (0,0),(-1,0),10),
        ]))

        story.append(table)

    else:

        story.append(Paragraph("No maintenance recommendations.", normal))

    story.append(Spacer(1, 0.30 * inch))

    # ===================================================
    # COMPLIANCE
    # ===================================================

    story.append(Paragraph("<b>Compliance Intelligence</b>", heading))

    compliance = analysis.get("compliance", [])

    if compliance:

        table_data = [["Rule", "Status"]]

        for item in compliance:
            table_data.append([
                item.get("rule", ""),
                item.get("status", "")
            ])

        table = Table(table_data, colWidths=[250,150])

        table.setStyle(TableStyle([
            ("BACKGROUND",(0,0),(-1,0),colors.HexColor("#16A34A")),
            ("TEXTCOLOR",(0,0),(-1,0),colors.white),
            ("GRID",(0,0),(-1,-1),1,colors.grey),
            ("FONTNAME",(0,0),(-1,0),"Helvetica-Bold"),
            ("BACKGROUND",(0,1),(-1,-1),colors.beige),
            ("BOTTOMPADDING",(0,0),(-1,0),10),
        ]))

        story.append(table)

    else:

        story.append(Paragraph("No compliance report available.", normal))

    story.append(Spacer(1, 0.30 * inch))

    # ===================================================
    # FOOTER
    # ===================================================

    story.append(Paragraph("<b>Generated by IndusMind AI v1.0</b>", heading))
    story.append(
        Paragraph(
            "AI Powered Industrial Knowledge Intelligence Platform",
            normal,
        )
    )

    doc.build(story)

    return send_file(pdf_file, as_attachment=True)