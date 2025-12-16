import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as projectsDb from '../projectsDb';

describe('Projects Database Operations', () => {
  let testProjectId: number;

  it('should create a new project', async () => {
    const project = await projectsDb.createProject({
      code: 'TEST001',
      titleAr: 'مشروع اختبار',
      titleEn: 'Test Project',
      descriptionAr: 'وصف المشروع الاختباري',
      descriptionEn: 'Test project description',
      locationAr: 'الرياض',
      locationEn: 'Riyadh',
      clientAr: 'عميل اختبار',
      clientEn: 'Test Client',
      category: 'residential',
      constructionArea: '1000 m²',
      floorArea: '800 m²',
      floors: '3 Floors',
      imageUrl: '/images/test.jpg',
      featured: false,
      isActive: true,
    });

    expect(project).toBeDefined();
    expect(project.id).toBeDefined();
    expect(project.code).toBe('TEST001');
    expect(project.titleEn).toBe('Test Project');
    expect(project.titleAr).toBe('مشروع اختبار');
    
    testProjectId = project.id;
  });

  it('should get all projects', async () => {
    const projects = await projectsDb.getAllProjects(false);
    expect(Array.isArray(projects)).toBe(true);
    expect(projects.length).toBeGreaterThan(0);
  });

  it('should get project by ID', async () => {
    const project = await projectsDb.getProjectById(testProjectId);
    expect(project).toBeDefined();
    expect(project?.code).toBe('TEST001');
  });

  it('should get project by code', async () => {
    const project = await projectsDb.getProjectByCode('TEST001');
    expect(project).toBeDefined();
    expect(project?.titleEn).toBe('Test Project');
  });

  it('should update a project', async () => {
    const updated = await projectsDb.updateProject(testProjectId, {
      titleEn: 'Updated Test Project',
      featured: true,
    });

    expect(updated).toBeDefined();
    expect(updated?.titleEn).toBe('Updated Test Project');
    expect(updated?.featured).toBe(true);
  });

  it('should delete a project', async () => {
    const result = await projectsDb.deleteProject(testProjectId);
    expect(result.success).toBe(true);

    const deleted = await projectsDb.getProjectById(testProjectId);
    expect(deleted).toBeNull();
  });
});
