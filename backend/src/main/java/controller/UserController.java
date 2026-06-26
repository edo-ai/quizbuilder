package controller;

import DTO.UpdateUserDTO;
import DTO.UpdateUserPasswordDTO;
import DTO.UserDTO;
import io.quarkus.elytron.security.common.BcryptUtil;
import jakarta.annotation.security.RolesAllowed;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import model.User;
import org.jose4j.json.internal.json_simple.JSONObject;
import service.TokenService;
import service.UserService;

import java.util.List;

@Path("users")
public class UserController {

    @Inject
    TokenService tokenService;

    @Inject
    UserService userService;

    @POST
    @Path("login")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response login(User user) {
        User foundUser = userService.getUserByMail(user.getMail());
        if (foundUser != null && BcryptUtil.matches(user.getPassword(), foundUser.getPassword())) {
            String token = tokenService.generateToken(foundUser);
            UserDTO userDTO = UserDTO.fromUser(foundUser);
            JSONObject response = new JSONObject();
            response.put("token", token);
            response.put("user", userDTO);
            return Response.ok().entity(response).build();
        } else {
            return Response.status(Response.Status.UNAUTHORIZED).entity("Invalid credentials").build();
        }
    }

    @GET
    @Path("getUserByToken")
    @Produces(MediaType.APPLICATION_JSON)
    public Response getUserByToken(@QueryParam("token") String token) {
        try{
            String userEmail = tokenService.extractEmailFromToken(token);
            UserDTO user = userService.getUserDTOByMail(userEmail);
            return Response.ok().entity(user).build();
        }catch (RuntimeException e){
            return Response.status(Response.Status.BAD_REQUEST).entity("Invalid token").build();
        }
    }

    @GET
    @Path("getAll")
    @RolesAllowed({"admin", "teacher"})
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAll() {
        List<UserDTO> users = userService.getAll();
        return Response.ok().entity(users).build();
    }

    @POST
    @Path("create")
    @RolesAllowed("admin")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response createUser(User user) {
        try {
            userService.createUser(user);
            return Response.status(Response.Status.CREATED).entity(UserDTO.fromUser(user)).build();
        } catch (RuntimeException e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("Error: " + e.getMessage())
                    .build();
        }
    }

    @DELETE
    @Path("delete/{id}")
    @RolesAllowed("admin")
    @Produces(MediaType.APPLICATION_JSON)
    public Response deleteUser(@PathParam("id") Long id) {
        try {
            userService.deleteUser(id);
            return Response.ok().entity("User deleted successfully").build();
        } catch (RuntimeException e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("Error: " + e.getMessage())
                    .build();
        }
    }

    @PUT
    @Path("update/{id}")
    @RolesAllowed("admin")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateUser(@PathParam("id") Long id, UpdateUserDTO userDTO) {
        try {
            userService.updateUser(id, userDTO);
            return Response.ok().entity("User updated successfully").build();
        } catch (RuntimeException e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("Error: " + e.getMessage())
                    .build();
        }
    }

    @PUT
    @Path("updatePassword/{id}")
    @RolesAllowed({"admin", "teacher", "student"})
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateUserPassword(@PathParam("id") Long id, UpdateUserPasswordDTO userDTO) {
        try {
            User foundUser = userService.getUserByMail(userDTO.getOldMail());
            if (foundUser != null && BcryptUtil.matches(userDTO.getOldPassword(), foundUser.getPassword())) {
                userService.updateUserPassword(id, userDTO);
                return Response.ok().entity("User updated successfully").build();
            } else {
                return Response.status(Response.Status.UNAUTHORIZED).entity("Invalid credentials").build();
            }

        } catch (RuntimeException e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("Error: " + e.getMessage())
                    .build();
        }
    }

}


