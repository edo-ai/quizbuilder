package DTO;

import java.util.Set;

public class UpdateGroupDTO {
    private String name;
    private Set<Long> usersToAdd;
    private Set<Long> usersToRemove;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Set<Long> getUsersToAdd() {
        return usersToAdd;
    }

    public void setUsersToAdd(Set<Long> usersToAdd) {
        this.usersToAdd = usersToAdd;
    }

    public Set<Long> getUsersToRemove() {
        return usersToRemove;
    }

    public void setUsersToRemove(Set<Long> usersToRemove) {
        this.usersToRemove = usersToRemove;
    }
}
