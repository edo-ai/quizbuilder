package controller;

import jakarta.annotation.security.RolesAllowed;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import model.Category;
import service.CategoryService;

import java.util.List;

@Path("category")
public class CategoryController {
    @Inject
    CategoryService categoryService;

    @GET
    @Path("getAll")
    @RolesAllowed({"admin", "teacher", "student"})
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAll() {
        List<Category> categories = categoryService.getAll();
        return Response.ok(categories).build();
    }

    @POST
    @Path("create")
    @RolesAllowed({"admin", "teacher"})
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response create(Category category) {
        try {
            categoryService.create(category);
            return Response.status(Response.Status.CREATED).entity("Category created").build();
        } catch (RuntimeException e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("Error: " + e.getMessage())
                    .build();
        }
    }

}
