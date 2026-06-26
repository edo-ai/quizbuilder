package DTO;

import model.User;

public class UserDTO {
    private long id;
    private String mail;
    private String role;

    public UserDTO() {
    }

    public UserDTO(long id, String mail, String role) {
        this.id = id;
        this.mail = mail;
        this.role = role;
    }

    public static UserDTO fromUser(User user) {
        return new UserDTO(user.getId(), user.getMail(), user.getRole());
    }

    // Getters et setters
    public long getId() { return id; }
    public void setId(long id) { this.id = id; }

    public String getMail() { return mail; }
    public void setMail(String mail) { this.mail = mail; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
}
