package controller;

import DTO.GroupDTO;
import DTO.UpdateGroupDTO;
import jakarta.annotation.security.RolesAllowed;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import model.Group;
import service.GroupService;

import java.util.List;

@Path("groups")
public class GroupController {

    @Inject
    GroupService groupService;

    @GET
    @Path("getAll")
    @RolesAllowed({"admin", "teacher"})
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAll() {
        List<GroupDTO> groups = groupService.getAll();
        return Response.ok(groups).build();
    }

    @POST
    @Path("create")
    @RolesAllowed({"admin", "teacher"})
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response create(Group group) {
        try {
            groupService.create(group);
            return Response.status(Response.Status.CREATED).entity("Group created").build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST).entity(e.getMessage()).build();
        }
    }

    @DELETE
    @Path("delete/{id}")
    @RolesAllowed({"admin", "teacher"})
    @Produces(MediaType.APPLICATION_JSON)
    public Response delete(@PathParam("id") Long id) {
        try {
            groupService.deleteGroup(id);
            return Response.ok().entity("Group deleted successfully").build();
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
    public Response update(@PathParam("id") long id, UpdateGroupDTO updateGroup) {
        try {
            groupService.update(id, updateGroup);
            return Response.status(Response.Status.OK).entity("Group updated").build();
        } catch (IllegalArgumentException e) {
            return Response.status(Response.Status.NOT_FOUND).entity(e.getMessage()).build();
        } catch (Exception e) {
            return Response.status(Response.Status.INTERNAL_SERVER_ERROR).entity("An error occurred").build();
        }
    }

}
