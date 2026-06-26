package DTO;

import model.Group;
import model.Quizz;

import java.util.Set;
import java.util.stream.Collectors;

public class GroupDTO {
    private long id;
    private String name;
    private Set<UserDTO> users;

    public GroupDTO(long id, String name, Set<UserDTO> users) {
        this.id = id;
        this.name = name;
        this.users = users;
    }

    public static GroupDTO fromGroup(Group group) {
        Set<UserDTO> userDTOs = group.getUsers().stream()
                .map(UserDTO::fromUser)
                .collect(Collectors.toSet());

        return new GroupDTO(group.getId(), group.getName(), userDTOs);
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Set<UserDTO> getUsers() {
        return users;
    }

    public void setUsers(Set<UserDTO> users) {
        this.users = users;
    }
}
