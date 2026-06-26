package service;

import DTO.UpdateUserDTO;
import DTO.UpdateUserPasswordDTO;
import DTO.UserDTO;
import io.quarkus.elytron.security.common.BcryptUtil;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import model.User;
import org.jose4j.jwk.Use;
import repository.UserRepository;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@ApplicationScoped
public class UserService {

    @Inject
    UserRepository userRepository;

    public List<UserDTO> getAll() {
        return userRepository.findAll().stream()
                .map(UserDTO::fromUser)
                .collect(Collectors.toList());
    }

    public User getUserByMail(String mail) {
        Optional<User> user = userRepository.findByMail(mail);

        return user.orElse(null);
    }

    public UserDTO getUserDTOByMail(String mail) {
        User user = getUserByMail(mail);
        return user != null ? UserDTO.fromUser(user) : null;
    }


    @Transactional
    public void createUser(User user) {
        if (getUserByMail(user.getMail()) != null) {
            throw new RuntimeException("User with mail " + user.getMail() + " already exists");
        }

        String hashedPassword = BcryptUtil.bcryptHash(user.getPassword());
        user.setPassword(hashedPassword);

        userRepository.persist(user);
    }

    @Transactional
    public void deleteUser(Long id) {
        User user = userRepository.findById(id);
        if (user == null) {
            throw new RuntimeException("User with id " + id + " not found");
        }

        userRepository.delete(user);
    }

    @Transactional
    public void updateUser(Long id, UpdateUserDTO updatedUser) {
        User existingUser = userRepository.findById(id);

        if(existingUser != null) {
            if(updatedUser.getNewMail() != null) {
                existingUser.setMail(updatedUser.getNewMail());
            }

            if(updatedUser.getNewPassword() != null) {
                existingUser.setPassword(BcryptUtil.bcryptHash(updatedUser.getNewPassword()));
            }

            if(updatedUser.getNewRole() != null) {
                existingUser.setRole(updatedUser.getNewRole());
            }

            userRepository.persist(existingUser);
        }

    }

    @Transactional
    public void updateUserPassword(Long id, UpdateUserPasswordDTO updatedUser) {
        User existingUser = userRepository.findById(id);

        if(existingUser != null) {
            if(updatedUser.getNewMail() != null) {
                existingUser.setMail(updatedUser.getNewMail());
            }

            if(updatedUser.getNewPassword() != null) {
                existingUser.setPassword(BcryptUtil.bcryptHash(updatedUser.getNewPassword()));
            }

            userRepository.persist(existingUser);
        }

    }
}
