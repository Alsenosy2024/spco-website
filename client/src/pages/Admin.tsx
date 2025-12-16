import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Save, 
  X, 
  Upload, 
  Building2, 
  Settings,
  Image as ImageIcon,
  ChevronLeft
} from "lucide-react";
import { Link } from "wouter";

interface ProjectForm {
  id?: number;
  code: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  locationAr: string;
  locationEn: string;
  clientAr: string;
  clientEn: string;
  category: string;
  constructionArea: string;
  floorArea: string;
  floors: string;
  imageUrl: string;
  featured: boolean;
  isActive: boolean;
}

const emptyProject: ProjectForm = {
  code: '',
  titleAr: '',
  titleEn: '',
  descriptionAr: '',
  descriptionEn: '',
  locationAr: '',
  locationEn: '',
  clientAr: '',
  clientEn: '',
  category: 'residential',
  constructionArea: '',
  floorArea: '',
  floors: '',
  imageUrl: '',
  featured: false,
  isActive: true,
};

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'projects' | 'settings'>('projects');
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState<ProjectForm>(emptyProject);
  
  const { data: projects, refetch } = trpc.projects.listAll.useQuery();
  const createProject = trpc.projects.create.useMutation({
    onSuccess: () => {
      refetch();
      setIsEditing(false);
      setCurrentProject(emptyProject);
    }
  });
  const updateProject = trpc.projects.update.useMutation({
    onSuccess: () => {
      refetch();
      setIsEditing(false);
      setCurrentProject(emptyProject);
    }
  });
  const deleteProject = trpc.projects.delete.useMutation({
    onSuccess: () => refetch()
  });

  const handleSave = () => {
    if (currentProject.id) {
      updateProject.mutate({
        id: currentProject.id,
        ...currentProject,
        category: currentProject.category as any,
      });
    } else {
      createProject.mutate({
        ...currentProject,
        category: currentProject.category as any,
      });
    }
  };

  const handleEdit = (project: any) => {
    setCurrentProject({
      id: project.id,
      code: project.code || '',
      titleAr: project.titleAr || '',
      titleEn: project.titleEn || '',
      descriptionAr: project.descriptionAr || '',
      descriptionEn: project.descriptionEn || '',
      locationAr: project.locationAr || '',
      locationEn: project.locationEn || '',
      clientAr: project.clientAr || '',
      clientEn: project.clientEn || '',
      category: project.category || 'residential',
      constructionArea: project.constructionArea || '',
      floorArea: project.floorArea || '',
      floors: project.floors || '',
      imageUrl: project.imageUrl || '',
      featured: project.featured || false,
      isActive: project.isActive ?? true,
    });
    setIsEditing(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this project?')) {
      deleteProject.mutate({ id });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#1a365d] text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Back to Site
                </Button>
              </Link>
              <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                SPCO Admin Dashboard
              </h1>
            </div>
            <img src="/images/logo.png" alt="SPCO" className="h-10 brightness-0 invert" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <nav className="bg-white rounded-xl shadow-sm p-4 space-y-2">
              <button
                onClick={() => setActiveTab('projects')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'projects' 
                    ? 'bg-[#1a365d] text-white' 
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <Building2 className="w-5 h-5" />
                <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Projects</span>
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'settings' 
                    ? 'bg-[#1a365d] text-white' 
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <Settings className="w-5 h-5" />
                <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Settings</span>
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'projects' && (
              <div className="space-y-6">
                {/* Projects Header */}
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-[#1a365d]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Manage Projects
                  </h2>
                  <Button 
                    onClick={() => {
                      setCurrentProject(emptyProject);
                      setIsEditing(true);
                    }}
                    className="bg-[#d4a574] hover:bg-[#c49464] text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Project
                  </Button>
                </div>

                {/* Edit Form */}
                {isEditing && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-xl shadow-sm p-6"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold text-[#1a365d]">
                        {currentProject.id ? 'Edit Project' : 'Add New Project'}
                      </h3>
                      <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Project Code</label>
                        <input
                          type="text"
                          value={currentProject.code}
                          onChange={(e) => setCurrentProject({ ...currentProject, code: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                          placeholder="e.g., M670"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                          value={currentProject.category}
                          onChange={(e) => setCurrentProject({ ...currentProject, category: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                        >
                          <option value="residential">Residential</option>
                          <option value="commercial">Commercial</option>
                          <option value="mixed-use">Mixed-Use</option>
                          <option value="industrial">Industrial</option>
                          <option value="hospitality">Hospitality</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title (English)</label>
                        <input
                          type="text"
                          value={currentProject.titleEn}
                          onChange={(e) => setCurrentProject({ ...currentProject, titleEn: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title (Arabic)</label>
                        <input
                          type="text"
                          dir="rtl"
                          value={currentProject.titleAr}
                          onChange={(e) => setCurrentProject({ ...currentProject, titleAr: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description (English)</label>
                        <textarea
                          rows={3}
                          value={currentProject.descriptionEn}
                          onChange={(e) => setCurrentProject({ ...currentProject, descriptionEn: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description (Arabic)</label>
                        <textarea
                          rows={3}
                          dir="rtl"
                          value={currentProject.descriptionAr}
                          onChange={(e) => setCurrentProject({ ...currentProject, descriptionAr: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location (English)</label>
                        <input
                          type="text"
                          value={currentProject.locationEn}
                          onChange={(e) => setCurrentProject({ ...currentProject, locationEn: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location (Arabic)</label>
                        <input
                          type="text"
                          dir="rtl"
                          value={currentProject.locationAr}
                          onChange={(e) => setCurrentProject({ ...currentProject, locationAr: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Client (English)</label>
                        <input
                          type="text"
                          value={currentProject.clientEn}
                          onChange={(e) => setCurrentProject({ ...currentProject, clientEn: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Client (Arabic)</label>
                        <input
                          type="text"
                          dir="rtl"
                          value={currentProject.clientAr}
                          onChange={(e) => setCurrentProject({ ...currentProject, clientAr: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Construction Area</label>
                        <input
                          type="text"
                          value={currentProject.constructionArea}
                          onChange={(e) => setCurrentProject({ ...currentProject, constructionArea: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                          placeholder="e.g., 5,000 m²"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Floors</label>
                        <input
                          type="text"
                          value={currentProject.floors}
                          onChange={(e) => setCurrentProject({ ...currentProject, floors: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                          placeholder="e.g., 2 Basements + 3 Upper"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                        <input
                          type="text"
                          value={currentProject.imageUrl}
                          onChange={(e) => setCurrentProject({ ...currentProject, imageUrl: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                          placeholder="/images/projects/..."
                        />
                      </div>
                      <div className="col-span-2 flex items-center gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={currentProject.featured}
                            onChange={(e) => setCurrentProject({ ...currentProject, featured: e.target.checked })}
                            className="w-4 h-4 text-[#d4a574] rounded focus:ring-[#d4a574]"
                          />
                          <span className="text-sm text-gray-700">Featured Project</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={currentProject.isActive}
                            onChange={(e) => setCurrentProject({ ...currentProject, isActive: e.target.checked })}
                            className="w-4 h-4 text-[#d4a574] rounded focus:ring-[#d4a574]"
                          />
                          <span className="text-sm text-gray-700">Active</span>
                        </label>
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        Cancel
                      </Button>
                      <Button 
                        onClick={handleSave}
                        className="bg-[#1a365d] hover:bg-[#1a365d]/90 text-white"
                        disabled={createProject.isPending || updateProject.isPending}
                      >
                        <Save className="w-4 h-4 mr-2" />
                        {createProject.isPending || updateProject.isPending ? 'Saving...' : 'Save Project'}
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Projects List */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Code</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Title</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Category</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Location</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {projects?.map((project: any) => (
                        <tr key={project.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm font-mono text-[#d4a574]">{project.code}</td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{project.titleEn}</div>
                              <div className="text-sm text-gray-500" dir="rtl">{project.titleAr}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-2 py-1 text-xs font-medium bg-[#1a365d]/10 text-[#1a365d] rounded-full capitalize">
                              {project.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">{project.locationEn}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              project.isActive 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-gray-100 text-gray-600'
                            }`}>
                              {project.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleEdit(project)}
                                className="text-[#1a365d] hover:bg-[#1a365d]/10"
                              >
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleDelete(project.id)}
                                className="text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {(!projects || projects.length === 0) && (
                        <tr>
                          <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                            No projects found. Click "Add Project" to create one.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-[#1a365d] mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Site Settings
                </h2>
                <p className="text-gray-600">
                  Site settings management coming soon. You can manage company information, contact details, and more.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
