package service;

import DTO.GroupDTO;
import DTO.UpdateGroupDTO;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import model.Group;
import model.User;
import repository.GroupRepository;
import repository.UserRepository;

import java.util.*;

@ApplicationScoped
public class GroupService {

    @Inject
    GroupRepository groupRepository;

    @Inject
    UserRepository userRepository;

    public List<GroupDTO> getAll() {
        List<Group> groups = groupRepository.findAll().stream().toList();
        List<GroupDTO> groupDTOS = new ArrayList<>();
        for(Group group : groups) {
            groupDTOS.add(GroupDTO.fromGroup(group));
        }

        return groupDTOS;
    }

    public Group getByName(String name) {
        Optional<Group> group = groupRepository.findByName(name);
        return group.orElse(null);
    }

    @Transactional
    public void create(Group group) {
        if (getByName(group.getName()) != null) {
            throw new IllegalArgumentException("Group already exists");
        }

        Set<User> persistedUsers = new HashSet<>();
        for (User user : group.getUsers()) {
            User persistedUser = userRepository.findById(user.getId());
            if (persistedUser != null) {
                persistedUsers.add(persistedUser);
                persistedUser.getGroups().add(group);
            } else {
                throw new IllegalArgumentException("User with ID " + user.getId() + " does not exist");
            }
        }

        group.setUsers(persistedUsers);
        groupRepository.persist(group);
    }

    @Transactional
    public void deleteGroup(Long id) {
        Group group = groupRepository.findById(id);
        if (group == null) {
            throw new RuntimeException("Group with id " + id + " not found");
        }

        for (User user : group.getUsers()) {
            user.getGroups().remove(group);
        }

        group.getUsers().clear();
        groupRepository.delete(group);
    }

    @Transactional
    public void update(long groupId, UpdateGroupDTO updateRequest) {
        Group group = groupRepository.findById(groupId);
        if (group == null) {
            throw new IllegalArgumentException("Group with ID " + groupId + " does not exist");
        }

        if (updateRequest.getName() != null && !updateRequest.getName().isEmpty()) {
            group.setName(updateRequest.getName());
        }

        if (updateRequest.getUsersToRemove() != null) {
            for (Long userId : updateRequest.getUsersToRemove()) {
                User user = userRepository.findById(userId);
                if (user != null) {
                    group.removeUser(user);
                }
            }
        }

        if (updateRequest.getUsersToAdd() != null) {
            for (Long userId : updateRequest.getUsersToAdd()) {
                User user = userRepository.findById(userId);
                if (user == null) {
                    throw new IllegalArgumentException("User with ID " + userId + " does not exist");
                }
                group.addUser(user);
            }
        }
    }

}
