import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_API_URL}/api/v1`,
    credentials: "include",
  }),

  endpoints: (builder) => ({
    // sign up function
    signUp: builder.mutation({
      query: (data) => ({
        url: "/auth/sign-up",
        method: "POST",
        body: data,
      }),
    }),

    // link verify
    verifyLink: builder.mutation({
      query: (token) => ({
        url: `/auth/verify-email?token=${token}`,
        method: "POST",
      }),
    }),

    // login
    login: builder.mutation({
      query: (data) => ({
        url: "/auth/login",
        method: "POST",
        body: data,
      }),
    }),

    // logout

    logOut: builder.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
    }),

    // get loggedIn user
    getLoggedInUser: builder.query({
      query: () => `/auth/me`,
    }),

    updateProilePicture: builder.mutation({
      query: (formData) => ({
        url: "/auth/upload-avatar",
        method: "PUT",
        body: formData,
      }),
    }),


    inviteMember: builder.mutation({
      query: (data) => ({
        url: "/invite-member",
        method: "POST",
        body:data
      })
    }),
    acceptMember: builder.mutation({
      query: (token) => ({
        url: `/accept?token=${token}`,
        method: "POST",
     
      })
    })

    // create all query upper sider
  }),
});

export const {
  useSignUpMutation,
  useVerifyLinkMutation,
  useLoginMutation,
  useGetLoggedInUserQuery,
  useUpdateProilePictureMutation,
  useLogOutMutation,
  useInviteMemberMutation,
  useAcceptMemberMutation
} = api;
export default api;
