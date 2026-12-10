from ninja import Router, File, Form
from ninja.files import UploadedFile
from typing import List, Optional
from django.shortcuts import get_object_or_404
from django.db import transaction
from .models import Project, ProjectImage
from .schemas import ProjectOut, ProjectIn
from core.auth import auth_bearer
import json

router = Router(tags=["Engine - Cases de Engenharia"])

# --- ROTAS PÚBLICAS ---

@router.get("/", response=List[ProjectOut])
def list_projects(request):
    """Retorna todos os cases com galeria e vídeo inclusos."""
    return Project.objects.all().prefetch_related('gallery').order_by('-created_at')

@router.get("/{project_id}", response=ProjectOut)
def get_project(request, project_id: int):
    """Busca um nó específico com todos os ativos de mídia."""
    return get_object_or_404(Project, id=project_id)

CATEGORY_MAP = {
    'FULLSTACK': 'FULLSTACK',
    'MACHINE_LEARNING': 'MACHINE_LEARNING',
    'HARDWARE': 'HARDWARE',
    'BE': 'FULLSTACK',
    'AT': 'FULLSTACK',
    'CV': 'MACHINE_LEARNING',
    'IOT': 'HARDWARE',
}


def _clean_optional_str(value: Optional[str]) -> Optional[str]:
    if value is None:
        return None
    stripped = value.strip()
    return stripped if stripped else None


def _parse_technologies(technologies: str) -> list:
    if not isinstance(technologies, str):
        return []
    try:
        parsed = json.loads(technologies)
        return parsed if isinstance(parsed, list) else [str(parsed)]
    except (ValueError, TypeError):
        return [t.strip() for t in technologies.split(',') if t.strip()]


def _build_project_data(
    title: str,
    category: str,
    status: str,
    technologies: str,
    problem_statement: str,
    solution_architecture: str,
    impact_metrics: str,
    github_link: Optional[str],
    live_demo: Optional[str],
) -> dict:
    normalized_category = CATEGORY_MAP.get(category.strip().upper(), category.strip())
    return {
        'title': title,
        'category': normalized_category,
        'status': status,
        'technologies': _parse_technologies(technologies),
        'problem_statement': problem_statement,
        'solution_architecture': solution_architecture,
        'impact_metrics': impact_metrics,
        'github_link': _clean_optional_str(github_link),
        'live_demo': _clean_optional_str(live_demo),
    }


# --- ROTAS PROTEGIDAS (REQUEREM LOGIN) ---

@router.post("/", response={201: ProjectOut}, auth=auth_bearer)
def create_project(
    request, 
    title: str = Form(...),
    category: str = Form(...),
    status: str = Form(...),
    technologies: str = Form(...),
    problem_statement: str = Form(...),
    solution_architecture: str = Form(...),
    impact_metrics: str = Form(...),
    github_link: str = Form(None),
    live_demo: str = Form(None),
    video_url: str = Form(None),
    cover_image: UploadedFile = File(None), 
    demo_video: UploadedFile = File(None),
    gallery_images: List[UploadedFile] = File(None) 
):
    with transaction.atomic():
        project_data = _build_project_data(
            title, category, status, technologies,
            problem_statement, solution_architecture, impact_metrics,
            github_link, live_demo,
        )
        project_data['video_url'] = _clean_optional_str(video_url)

        project = Project.objects.create(**project_data)

        if cover_image:
            project.cover_image = cover_image
        if demo_video:
            project.video_demo = demo_video
        
        project.save()

        if gallery_images:
            for img in gallery_images:
                ProjectImage.objects.create(project=project, image=img)

    return 201, project

@router.delete("/gallery/{image_id}", response={204: None}, auth=auth_bearer)
def delete_gallery_image(request, image_id: int):
    """Remove uma imagem da galeria do banco e apaga o arquivo físico em disco."""
    img = get_object_or_404(ProjectImage, id=image_id)
    if img.image:
        img.image.delete(save=False)
    img.delete()
    return 204, None

@router.delete("/{project_id}", response={204: None}, auth=auth_bearer)
def delete_project(request, project_id: int):
    """Remove o projeto e limpa os arquivos de mídia associados."""
    project = get_object_or_404(Project, id=project_id)
    if project.cover_image:
        project.cover_image.delete(save=False)
    if project.video_demo:
        project.video_demo.delete(save=False)
    for gallery_item in project.gallery.all():
        if gallery_item.image:
            gallery_item.image.delete(save=False)
    project.delete()
    return 204, None

@router.post("/{project_id}", response=ProjectOut, auth=auth_bearer)
def update_project(
    request, 
    project_id: int,
    title: str = Form(...),
    category: str = Form(...),
    status: str = Form(...),
    technologies: str = Form(...),
    problem_statement: str = Form(...),
    solution_architecture: str = Form(...),
    impact_metrics: str = Form(...),
    github_link: str = Form(None),
    live_demo: str = Form(None),
    video_url: str = Form(None),
    cover_image: UploadedFile = File(None), 
    demo_video: UploadedFile = File(None),
    gallery_images: List[UploadedFile] = File(None) 
):
    
    project = get_object_or_404(Project, id=project_id)
    
    with transaction.atomic():
        project_data = _build_project_data(
            title, category, status, technologies,
            problem_statement, solution_architecture, impact_metrics,
            github_link, live_demo,
        )

        for key, value in project_data.items():
            setattr(project, key, value)

        if video_url is not None:
            project.video_url = _clean_optional_str(video_url)
            
        if cover_image:
            project.cover_image = cover_image
        if demo_video:
            project.video_demo = demo_video
            
        project.save()

        if gallery_images:
            for img in gallery_images:
                ProjectImage.objects.create(project=project, image=img)
                
    return project