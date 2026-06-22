import api from "./authQuery"
const projectApi = api.injectEndpoints({
    endpoints: (builder) => ({
        
        createProject: builder.mutation({
            query: (data) => ({
                url: "/create-project",
                method: "POST",
                body:data
            })
        }),



        // get projects
        getDashboardStatus: builder.query({
            query:(id)=>`dashboard-status/${id}`
        }),
        getProjects: builder.query({
            query:()=>"/projects"
        }),

        getMemberInProject: builder.query({
            query: (project) => `/members/${project}`,
        }),

        // sprint
        createSprint: builder.mutation({
            query: (data) => ({
                url: "/create-sprint",
                method: "POST",
                body:data
            })
        }),

        // get Sprints
        getSprints: builder.query({
            query: (project) =>`/sprints/${project}`,
        }),

        // task queries
     addTask: builder.mutation({
            query: (data) => ({
                url: "/task/create-task",
                method: "POST",
                body:data
            })
     }),

        getTasks: builder.query({
         query:(sprint)=>`/task/tasks/${sprint}`,
     }),
     
        updateTask: builder.mutation({
            query: ({task,data}) => ({
                url: `/task/update/${task}`,
                method: "PUT",
                body:data
         })
     }),
     

    })
})

export const {
    useCreateProjectMutation,
    useGetProjectsQuery,
    useCreateSprintMutation,
    useGetSprintsQuery,
    useAddTaskMutation,
    useLazyGetTasksQuery,
    useLazyGetMemberInProjectQuery,
    useUpdateTaskMutation,

    useGetDashboardStatusQuery
    
} = projectApi