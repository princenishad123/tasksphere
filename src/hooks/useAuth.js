import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useGetLoggedInUserQuery } from "../queries/authQuery";
import { setLogin } from "../features/auth/authSlice";

const useAuth = () => {
    const { user, isLoggedIn } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    // API call only if user is not logged in
    const { data, isLoading, isError } = useGetLoggedInUserQuery(undefined, {
        skip: isLoggedIn,  // Skip fetching if already logged in
    });

    useEffect(() => {
        if (data?.data && !isLoggedIn) {
            dispatch(setLogin(data?.data));
        }
    }, [data, isLoggedIn, dispatch]);

    return { user, isLoggedIn, isLoading, isError };
};

export default useAuth;
