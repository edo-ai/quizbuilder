package controller;

import DTO.QuizzDTO;
import DTO.UpdateQuizzDTO;
import jakarta.annotation.security.RolesAllowed;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import model.Quizz;
import service.QuizzService;

import java.util.List;

@Path("quizz")
public class QuizzController {
    @Inject
    QuizzService quizzService;

    @GET
    @Path("getAll")
    @RolesAllowed({"admin", "teacher", "student"})
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAll() {
        List<QuizzDTO> quizzDTOS = quizzService.getAllQuizzes();
        return Response.ok(quizzDTOS).build();
    }

    @GET
    @RolesAllowed({"admin", "teacher", "student"})
    @Path("getAllByGroup/{id}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAllByGroup(@PathParam("id") Long id) {
        try {
            List<QuizzDTO> quizzDTOS = quizzService.getAllQuizzesByGroup(id);
            return Response.ok(quizzDTOS).build();
        } catch (Exception e) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
    }

    @GET
    @RolesAllowed({"admin", "teacher", "student"})
    @Path("/getAllByUser/{userId}")
    public Response getQuizzesByUser(@PathParam("userId") Long userId) {
        try {
            List<QuizzDTO> quizzDTOS = quizzService.getAllQuizzesByUser(userId);
            return Response.ok(quizzDTOS).build();
        } catch (Exception e) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
    }

    @GET
    @Path("getById/{id}")
    @RolesAllowed({"admin", "teacher", "student"})
    @Produces(MediaType.APPLICATION_JSON)
    public Response getById(@PathParam("id") Long id) {
        try {
            return Response.ok(quizzService.getQuizzById(id)).build();
        } catch (Exception e) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
    }

    @POST
    @Path("create")
    @RolesAllowed({"admin", "teacher"})
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response create(Quizz quizz) {
        try {
            quizzService.create(quizz);
            return Response.status(Response.Status.CREATED).entity("Quizz created").build();
        } catch (RuntimeException e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("Error: " + e.getMessage())
                    .build();
        }
    }

    @DELETE
    @Path("delete/{id}")
    @RolesAllowed({"admin", "teacher"})
    @Produces(MediaType.APPLICATION_JSON)
    public Response delete(@PathParam("id") Long id) {
        try {
            quizzService.deleteQuizz(id);
            return Response.ok().entity("Quizz deleted successfully").build();
        } catch (RuntimeException e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("Error: " + e.getMessage())
                    .build();
        }
    }

    @PUT
    @Path("update/{id}")
    @RolesAllowed({"admin", "teacher"})
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response update(@PathParam("id") long id, UpdateQuizzDTO updateQuizzDTO) {
        try {
            quizzService.update(id, updateQuizzDTO);
            return Response.status(Response.Status.OK).entity("Quizz updated").build();
        } catch (IllegalArgumentException e) {
            return Response.status(Response.Status.NOT_FOUND).entity(e.getMessage()).build();
        } catch (Exception e) {
            return Response.status(Response.Status.INTERNAL_SERVER_ERROR).entity("An error occurred").build();
        }
    }
}
