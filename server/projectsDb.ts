import { eq, desc, asc } from "drizzle-orm";
import { getDb } from "./db";
import { projects, projectImages, InsertProject, InsertProjectImage } from "../drizzle/schema";

export async function getAllProjects(activeOnly = true) {
  const db = await getDb();
  if (!db) return [];
  
  const query = activeOnly 
    ? db.select().from(projects).where(eq(projects.isActive, true)).orderBy(asc(projects.sortOrder))
    : db.select().from(projects).orderBy(asc(projects.sortOrder));
  
  return query;
}

export async function getProjectById(id: number) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
  return result[0] || null;
}

export async function getProjectByCode(code: string) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.select().from(projects).where(eq(projects.code, code)).limit(1);
  return result[0] || null;
}

export async function createProject(data: InsertProject) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(projects).values(data);
  return getProjectByCode(data.code);
}

export async function updateProject(id: number, data: Partial<InsertProject>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(projects).set(data).where(eq(projects.id, id));
  return getProjectById(id);
}

export async function deleteProject(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Delete associated images first
  await db.delete(projectImages).where(eq(projectImages.projectId, id));
  // Delete the project
  await db.delete(projects).where(eq(projects.id, id));
  return { success: true };
}

export async function getProjectImages(projectId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(projectImages).where(eq(projectImages.projectId, projectId)).orderBy(asc(projectImages.sortOrder));
}

export async function addProjectImage(data: InsertProjectImage) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(projectImages).values(data);
  return true;
}

export async function deleteProjectImage(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(projectImages).where(eq(projectImages.id, id));
  return true;
}
