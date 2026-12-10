from django.test import TestCase, Client
from django.contrib.auth.models import User
from django.core.files.uploadedfile import SimpleUploadedFile
from core.auth import create_token
from .models import Project, ProjectImage
import json

class ProjectIntegrationTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(username='admin_test', password='password123')
        self.token = create_token(self.user)
        self.auth_headers = {'HTTP_AUTHORIZATION': f'Bearer {self.token}'}

    def test_create_project_with_new_fields(self):
        """
        Testa o endpoint /api/v1/cases/ simulando o envio de dados do novo
        ProjectForm.tsx (que inclui problem_statement, github_link, etc).
        """
        url = '/api/v1/cases/'
        
        # O React converte as tecnologias num array JSON
        technologies_json = json.dumps(["Python", "Django", "React"])
        
        data = {
            'title': 'Sistema Integrado de Automação',
            'category': 'HARDWARE',
            'status': 'Em construção',
            'technologies': technologies_json,
            'problem_statement': 'Falta de monitoramento em tempo real nos equipamentos.',
            'solution_architecture': 'Sensores IoT via MQTT integrados a um backend Django.',
            'impact_metrics': 'Redução de 40% em tempo de inatividade.',
            'github_link': 'https://github.com/paulo/iot-project',
            'live_demo': 'https://iot.demo.com',
            'video_url': 'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing',
        }
        
        # O NinjaAPI com Form[] espera dados como multipart/form-data ou x-www-form-urlencoded
        response = self.client.post(url, data, **self.auth_headers)
        
        self.assertEqual(response.status_code, 201, f"Erro ao criar projeto: {response.content}")
        
        # Validar payload de resposta
        project_data = response.json()
        self.assertEqual(project_data['title'], data['title'])
        self.assertEqual(project_data['category'], 'HARDWARE')
        self.assertEqual(project_data['problem_statement'], data['problem_statement'])
        self.assertEqual(project_data['solution_architecture'], data['solution_architecture'])
        self.assertEqual(project_data['github_link'], data['github_link'])
        self.assertEqual(project_data['live_demo'], data['live_demo'])
        self.assertEqual(project_data['video_url'], data['video_url'])
        
        # O backend converte o JSON de technologies devolta para lista
        self.assertIn("Django", project_data['technologies'])

    def test_update_project_video_url(self):
        """Testa atualização e remoção do video_url via endpoint de edição."""
        create_payload = {
            'title': 'Projeto Drive Video',
            'category': 'FULLSTACK',
            'status': 'Concluído',
            'technologies': json.dumps(["React", "Django"]),
            'problem_statement': 'Problema inicial.',
            'solution_architecture': 'Arquitetura inicial.',
            'impact_metrics': '+30% performance',
            'video_url': 'https://drive.google.com/file/d/11111111111111111/view',
        }
        create_res = self.client.post('/api/v1/cases/', create_payload, **self.auth_headers)
        self.assertEqual(create_res.status_code, 201)
        project_id = create_res.json()['id']

        new_url = 'https://drive.google.com/file/d/22222222222222222/view?usp=sharing'
        update_payload = {**create_payload, 'video_url': new_url}
        update_res = self.client.post(f'/api/v1/cases/{project_id}', update_payload, **self.auth_headers)
        self.assertEqual(update_res.status_code, 200)
        self.assertEqual(update_res.json()['video_url'], new_url)

        clear_payload = {**create_payload, 'video_url': ''}
        clear_res = self.client.post(f'/api/v1/cases/{project_id}', clear_payload, **self.auth_headers)
        self.assertEqual(clear_res.status_code, 200)
        self.assertIsNone(clear_res.json()['video_url'])

    def test_delete_gallery_image(self):
        """Testa remoção de foto da galeria via DELETE /api/v1/cases/gallery/{image_id}."""
        project = Project.objects.create(
            title='Projeto Galeria',
            category='HARDWARE',
            status='Concluído',
            technologies=['ESP32'],
            problem_statement='Teste',
            solution_architecture='Teste',
            impact_metrics='Teste',
        )
        fake_img = SimpleUploadedFile('evidence.png', b'fake-png-bytes', content_type='image/png')
        gallery_item = ProjectImage.objects.create(project=project, image=fake_img)

        res = self.client.delete(f'/api/v1/cases/gallery/{gallery_item.id}', **self.auth_headers)
        self.assertEqual(res.status_code, 204)
        self.assertFalse(ProjectImage.objects.filter(id=gallery_item.id).exists())

    def test_delete_project(self):
        """Testa remoção de projeto via DELETE /api/v1/cases/{project_id} (sem barra final)."""
        project = Project.objects.create(
            title='Projeto Deletável',
            category='FULLSTACK',
            status='Em construção',
            technologies=['React'],
            problem_statement='Teste',
            solution_architecture='Teste',
            impact_metrics='Teste',
        )
        res = self.client.delete(f'/api/v1/cases/{project.id}', **self.auth_headers)
        self.assertEqual(res.status_code, 204)
        self.assertFalse(Project.objects.filter(id=project.id).exists())

    def test_list_projects(self):
        """
        Testa se os projetos criados são listados corretamente no formato exigido
        pelo Dashboard.tsx
        """
        # Cria um projeto primeiro
        self.test_create_project_with_new_fields()
        
        # Lista projetos (rota pública)
        url = '/api/v1/cases/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, 200)
        
        projects = response.json()
        self.assertGreater(len(projects), 0)
        
        # Valida se os campos novos estão na resposta
        first_project = projects[0]
        self.assertIn('problem_statement', first_project)
        self.assertIn('github_link', first_project)
        self.assertIn('category', first_project)


class CmsCrudIntegrationTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(username='cms_admin', password='password123')
        self.token = create_token(self.user)
        self.auth_headers = {'HTTP_AUTHORIZATION': f'Bearer {self.token}'}

    def test_academic_crud(self):
        payload = {
            'course': 'Engenharia da Computação',
            'institution': 'UFMA',
            'period': '2021 - 2026',
            'status': 'Cursando',
            'order': 1,
        }
        create_res = self.client.post(
            '/api/v1/cms/academic/',
            data=json.dumps(payload),
            content_type='application/json',
            **self.auth_headers,
        )
        self.assertEqual(create_res.status_code, 201)
        item_id = create_res.json()['id']

        update_res = self.client.put(
            f'/api/v1/cms/academic/{item_id}',
            data=json.dumps({**payload, 'status': 'Concluído', 'order': None}),
            content_type='application/json',
            **self.auth_headers,
        )
        self.assertEqual(update_res.status_code, 200)
        self.assertEqual(update_res.json()['status'], 'Concluído')
        self.assertEqual(update_res.json()['order'], 0)

        delete_res = self.client.delete(f'/api/v1/cms/academic/{item_id}', **self.auth_headers)
        self.assertEqual(delete_res.status_code, 204)

    def test_certification_form_crud(self):
        create_res = self.client.post(
            '/api/v1/cms/certifications/',
            data={
                'name': 'AWS Cloud Foundations',
                'issuer': 'AWS Academy',
                'date_info': '40h, 2025',
                'link': 'https://example.com/cert',
                'order': '1',
            },
            **self.auth_headers,
        )
        self.assertEqual(create_res.status_code, 201)
        cert_id = create_res.json()['id']

        update_res = self.client.post(
            f'/api/v1/cms/certifications/{cert_id}',
            data={
                'name': 'AWS Cloud Practitioner',
                'issuer': 'AWS',
                'date_info': '2026',
                'link': '',
                'order': '2',
            },
            **self.auth_headers,
        )
        self.assertEqual(update_res.status_code, 200)
        self.assertEqual(update_res.json()['name'], 'AWS Cloud Practitioner')
        self.assertIsNone(update_res.json()['link'])

        delete_res = self.client.delete(f'/api/v1/cms/certifications/{cert_id}', **self.auth_headers)
        self.assertEqual(delete_res.status_code, 204)

    def test_experience_and_skill_crud(self):
        exp_payload = {
            'role': 'Engenheiro de Software',
            'company': 'Core Engine',
            'period': '2025 - Atual',
            'description': 'Desenvolvimento fullstack.',
            'order': 1,
        }
        exp_res = self.client.post(
            '/api/v1/cms/experiences/',
            data=json.dumps(exp_payload),
            content_type='application/json',
            **self.auth_headers,
        )
        self.assertEqual(exp_res.status_code, 201)
        exp_id = exp_res.json()['id']

        exp_upd = self.client.put(
            f'/api/v1/cms/experiences/{exp_id}',
            data=json.dumps({**exp_payload, 'role': 'Tech Lead'}),
            content_type='application/json',
            **self.auth_headers,
        )
        self.assertEqual(exp_upd.status_code, 200)
        self.assertEqual(exp_upd.json()['role'], 'Tech Lead')

        skill_payload = {'category': 'Backend', 'name': 'Django Ninja', 'level': 'Avançado', 'order': 1}
        skill_res = self.client.post(
            '/api/v1/cms/skills/',
            data=json.dumps(skill_payload),
            content_type='application/json',
            **self.auth_headers,
        )
        self.assertEqual(skill_res.status_code, 201)
        skill_id = skill_res.json()['id']

        self.assertEqual(self.client.delete(f'/api/v1/cms/experiences/{exp_id}', **self.auth_headers).status_code, 204)
        self.assertEqual(self.client.delete(f'/api/v1/cms/skills/{skill_id}', **self.auth_headers).status_code, 204)
