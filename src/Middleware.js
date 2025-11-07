import { toast } from "react-toastify";

// successful alert message
export const msgAlertSuccess = (message) => {
    return toast.success(message, {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
    });
};

// info alert message
export const msgAlertInfo = (message) => {
    return toast.info(message, {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
    });
};

// error alert message
export const msgAlertError = (message) => {
    return toast.error(message, {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
    });
};


// handling rejected actions notifications
// if there's no rejected actions, will pass the action to the next middleware(if available) or reducer
export const errorMiddleware = store => next => action => {
    console.log("errMiddleware")
    if (action.type.endsWith("/rejected")) msgAlertError(action.payload || "Unexpected error happen")
    try {
        return next(action)
    } catch (err) {
        console.log(err)
        msgAlertError("Something went wrong, try again later")
        return
    }
}

// handling fulfilled actions notifications , after passed through all the middlewares
export const successMiddleware = store => next => action => {
    console.log("successMiddleware")
    if (action.type === "auth/deleteAccount/fulfilled") msgAlertSuccess("Account has been deleted.")
    else if (action.type === "notes/removeNote/fulfilled") msgAlertSuccess("Note has been deleted.")
    else if (action.type === "auth/logout") msgAlertSuccess("Logged out successfully.")
    else if (action.type.endsWith("/fulfilled")) msgAlertSuccess(action.payload.message)
    const result = next(action)
    return result
}