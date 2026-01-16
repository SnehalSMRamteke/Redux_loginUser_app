import axios from "axios"
import axiosInstance from '../../services/axiosInstance'

// export const registerUserAPI = (formData)=>{

//     return axiosInstance.post("user/register" , formData)
// }

export const registerUserAPI = (formData) => {
    return axiosInstance.post("user/register", formData, {
        headers: {
            "Content-Type": "multipart/form-data", // Forces correct parsing
        },
    });
};


export const loginUserAPI = (formData)=>{

    return axiosInstance.post("user/login" , formData)
}

export const getUserinfoAPI = ()=>{

    return axiosInstance.get("user/getUserInfo" )
}