"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, X, Code, Server, Palette } from "lucide-react"
import type React from "react"

type TechCategory = {
  id: string
  name: string
  icon: JSX.Element
}

type Technology = {
  id: string
  name: string
  categoryId: string
}

export default function TechStackSettings() {
  const [categories, setCategories] = useState<TechCategory[]>([
    { id: "frontend", name: "Frontend", icon: <Code className="w-4 h-4" /> },
    { id: "backend", name: "Backend", icon: <Server className="w-4 h-4" /> },
    { id: "design", name: "Design", icon: <Palette className="w-4 h-4" /> },
  ])

  const [technologies, setTechnologies] = useState<Technology[]>([
    { id: "1", name: "React", categoryId: "frontend" },
    { id: "2", name: "Next.js", categoryId: "frontend" },
    { id: "3", name: "TypeScript", categoryId: "frontend" },
    { id: "4", name: "Tailwind CSS", categoryId: "frontend" },
    { id: "5", name: "Node.js", categoryId: "backend" },
    { id: "6", name: "Python", categoryId: "backend" },
    { id: "7", name: "PostgreSQL", categoryId: "backend" },
    { id: "8", name: "GraphQL", categoryId: "backend" },
    { id: "9", name: "Figma", categoryId: "design" },
    { id: "10", name: "Framer", categoryId: "design" },
    { id: "11", name: "UI/UX", categoryId: "design" },
    { id: "12", name: "Design Systems", categoryId: "design" },
  ])

  const [isAddingCategory, setIsAddingCategory] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState("")
  const [selectedIcon, setSelectedIcon] = useState("code")

  const [isAddingTech, setIsAddingTech] = useState(false)
  const [newTechName, setNewTechName] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const [isLoading, setIsLoading] = useState(false)

  const handleAddCategory = () => {
    if (!newCategoryName) return

    let icon = <Code className="w-4 h-4" />
    if (selectedIcon === "server") icon = <Server className="w-4 h-4" />
    if (selectedIcon === "palette") icon = <Palette className="w-4 h-4" />

    const newCategory: TechCategory = {
      id: Date.now().toString(),
      name: newCategoryName,
      icon,
    }

    setCategories([...categories, newCategory])
    setNewCategoryName("")
    setSelectedIcon("code")
    setIsAddingCategory(false)
  }

  const handleAddTech = () => {
    if (!newTechName || !selectedCategory) return

    const newTech: Technology = {
      id: Date.now().toString(),
      name: newTechName,
      categoryId: selectedCategory,
    }

    setTechnologies([...technologies, newTech])
    setNewTechName("")
    setSelectedCategory("")
    setIsAddingTech(false)
  }

  const handleRemoveCategory = (id: string) => {
    setCategories(categories.filter((category) => category.id !== id))
    setTechnologies(technologies.filter((tech) => tech.categoryId !== id))
  }

  const handleRemoveTech = (id: string) => {
    setTechnologies(technologies.filter((tech) => tech.id !== id))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Имитация сохранения данных
    setTimeout(() => {
      setIsLoading(false)
      // Показать уведомление об успешном сохранении
    }, 1500)
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Tech Stack</h2>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Categories */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">Categories</h3>
            <button
              type="button"
              onClick={() => setIsAddingCategory(true)}
              className="px-3 py-1.5 rounded-lg bg-[#1d1d26] hover:bg-[#252532] transition-colors flex items-center gap-1 text-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Category</span>
            </button>
          </div>

          {isAddingCategory && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 bg-[#1d1d26] rounded-lg p-4 border border-[#2a2a38]"
            >
              <div className="mb-3">
                <label htmlFor="category-name" className="block text-sm font-medium mb-1.5">
                  Category Name
                </label>
                <input
                  type="text"
                  id="category-name"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
                  placeholder="e.g. Mobile Development"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-1.5">Icon</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedIcon("code")}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      selectedIcon === "code"
                        ? "bg-[#4a8ec7] text-white"
                        : "bg-[#252532] hover:bg-[#2a2a38] text-[#a3c5e6]"
                    } transition-colors`}
                  >
                    <Code className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIcon("server")}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      selectedIcon === "server"
                        ? "bg-[#4a8ec7] text-white"
                        : "bg-[#252532] hover:bg-[#2a2a38] text-[#a3c5e6]"
                    } transition-colors`}
                  >
                    <Server className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIcon("palette")}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      selectedIcon === "palette"
                        ? "bg-[#4a8ec7] text-white"
                        : "bg-[#252532] hover:bg-[#2a2a38] text-[#a3c5e6]"
                    } transition-colors`}
                  >
                    <Palette className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingCategory(false)}
                  className="px-4 py-2 rounded-lg border border-[#2a2a38] hover:border-[#4a8ec7]/30 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddCategory}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity"
                >
                  Add Category
                </button>
              </div>
            </motion.div>
          )}

          <div className="space-y-4">
            {categories.map((category) => (
              <div key={category.id} className="bg-[#1d1d26] rounded-lg p-4 border border-[#2a2a38]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#252532] flex items-center justify-center text-[#4a8ec7]">
                      {category.icon}
                    </div>
                    <h4 className="font-medium">{category.name}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveCategory(category.id)}
                    className="w-8 h-8 rounded-lg border border-[#2a2a38] hover:border-red-500/30 hover:text-red-400 transition-colors flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {technologies
                    .filter((tech) => tech.categoryId === category.id)
                    .map((tech) => (
                      <div
                        key={tech.id}
                        className="px-3 py-1.5 rounded-full bg-[#252532] border border-[#2a2a38] text-sm flex items-center gap-1.5"
                      >
                        <span>{tech.name}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveTech(tech.id)}
                          className="w-4 h-4 rounded-full hover:bg-[#2a2a38] hover:text-red-400 transition-colors flex items-center justify-center"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Technology */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">Technologies</h3>
            <button
              type="button"
              onClick={() => setIsAddingTech(true)}
              className="px-3 py-1.5 rounded-lg bg-[#1d1d26] hover:bg-[#252532] transition-colors flex items-center gap-1 text-sm"
              disabled={categories.length === 0}
            >
              <Plus className="w-4 h-4" />
              <span>Add Technology</span>
            </button>
          </div>

          {isAddingTech && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 bg-[#1d1d26] rounded-lg p-4 border border-[#2a2a38]"
            >
              <div className="mb-3">
                <label htmlFor="tech-name" className="block text-sm font-medium mb-1.5">
                  Technology Name
                </label>
                <input
                  type="text"
                  id="tech-name"
                  value={newTechName}
                  onChange={(e) => setNewTechName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
                  placeholder="e.g. React Native"
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="tech-category" className="block text-sm font-medium mb-1.5">
                  Category
                </label>
                <select
                  id="tech-category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors appearance-none"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingTech(false)}
                  className="px-4 py-2 rounded-lg border border-[#2a2a38] hover:border-[#4a8ec7]/30 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddTech}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity"
                >
                  Add Technology
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white font-medium hover:shadow-lg hover:shadow-[#4a8ec7]/20 transition-all flex items-center justify-center"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
