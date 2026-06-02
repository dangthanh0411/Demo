package com.swp391.pimsbackend.service;

import com.swp391.pimsbackend.model.Task;
import com.swp391.pimsbackend.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public Task save(Task task) {
        return taskRepository.save(task);
    }

    public Optional<Task> findById(Long id) {
        return taskRepository.findById(id);
    }

    public List<Task> findByProjectId(Long projectId) {
        return taskRepository.findByProjectId(projectId);
    }

    public List<Task> findByStatus(String status) {
        return taskRepository.findByStatus(status);
    }

    public List<Task> findByAssignedToId(Long userId) {
        return taskRepository.findByAssignedToId(userId);
    }

    public List<Task> findByProjectIdAndStatus(Long projectId, String status) {
        return taskRepository.findByProjectIdAndStatus(projectId, status);
    }

    public Optional<Task> updateTask(Long id, Task updatedTask) {
        return taskRepository.findById(id).map(task -> {
            task.setTitle(updatedTask.getTitle());
            task.setDescription(updatedTask.getDescription());
            task.setStatus(updatedTask.getStatus());
            task.setPriority(updatedTask.getPriority());
            task.setProgress(updatedTask.getProgress());
            task.setDueDate(updatedTask.getDueDate());
            if (updatedTask.getAssignedTo() != null) {
                task.setAssignedTo(updatedTask.getAssignedTo());
            }
            return taskRepository.save(task);
        });
    }

    public boolean deleteById(Long id) {
        if (taskRepository.existsById(id)) {
            taskRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public void updateProgress(Long taskId, int progress) {
        taskRepository.findById(taskId).ifPresent(task -> {
            task.setProgress(Math.min(100, Math.max(0, progress)));
            taskRepository.save(task);
        });
    }
}
