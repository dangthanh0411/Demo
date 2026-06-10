package com.swp391.pimsbackend.service;

import com.swp391.pimsbackend.model.Project;
import com.swp391.pimsbackend.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public Project save(Project project) {
        return projectRepository.save(project);
    }

    public Optional<Project> findById(Long id) {
        return projectRepository.findById(id);
    }

    public List<Project> findAll() {
        return projectRepository.findAll();
    }

    public List<Project> findByGroupId(String groupId) {
        return projectRepository.findByGroupId(groupId);
    }

    public List<Project> findByStatus(String status) {
        return projectRepository.findByStatus(status);
    }

    public List<Project> findByMentorId(Long mentorId) {
        return projectRepository.findByMentor_Id(mentorId);
    }

    public Optional<Project> updateProject(Long id, Project updatedProject) {
        return projectRepository.findById(id).map(project -> {
            project.setName(updatedProject.getName());
            project.setDescription(updatedProject.getDescription());
            project.setStatus(updatedProject.getStatus());
            project.setProgress(updatedProject.getProgress());
            project.setStartDate(updatedProject.getStartDate());
            project.setEndDate(updatedProject.getEndDate());
            if (updatedProject.getMentor() != null) {
                project.setMentor(updatedProject.getMentor());
            }
            return projectRepository.save(project);
        });
    }

    public boolean deleteById(Long id) {
        if (projectRepository.existsById(id)) {
            projectRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public void updateProgress(Long projectId, int progress) {
        projectRepository.findById(projectId).ifPresent(project -> {
            project.setProgress(Math.min(100, Math.max(0, progress)));
            projectRepository.save(project);
        });
    }
}
