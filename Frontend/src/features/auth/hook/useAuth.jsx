
import {useDispatch}  from "react-redux"
import { setError, setLoading, setUser } from "../state/auth.slice"
import { ForgetMail, ForgetPassword, GetMe, Login, Logout, Register, ResendMail, EditCustomerProfile } from "../service/auth.api.jsx"
import { useEffect } from "react"
import { useToast } from "../component/ToastPopup.jsx"

export  function useAuth(){

    const dispatch=useDispatch()
    const { showToast } = useToast()

const handleRegister=async({FullName,email,contact, isVerifiedTech,experienceYears,
     role,password,OrderId,AddressId})=>{


    try {

        dispatch(setLoading(true))

        const data=await Register({FullName,email,contact,isVerifiedTech,
            experienceYears,role,password,OrderId,AddressId})
        console.log(data);
        dispatch(setUser(data.user))

        
        return data;
    } catch (error) {
          console.log(`Error in handleRegister in useAuth, ${error}`);
       
        throw error;
    }
    finally{
        dispatch(setLoading(false))
    }

}


const handleLogin=async({FullName,email,password,OrderId,AddressId})=>{


    try {

        dispatch(setLoading(true))

        const data=await Login({FullName,email,password,OrderId,AddressId})
        console.log(data);
        dispatch(setUser(data.user))
        return data;
    } catch (error) {
          console.log(`Error in handleLogin in useAuth, ${error}`);
     
        throw error;
    }
finally{
    dispatch(setLoading(false))
}
}



const handleResendMail=async({email})=>{
 

    try {

        dispatch(setLoading(true))

        const data=await ResendMail({email})
        console.log("ResendMail success:", data);
        if (data?.user) dispatch(setUser(data.user))
        return data;
    } catch (error) {
        const errorMsg =
            error?.response?.data?.message ||
            error?.message ||
            "Failed to resend verification email.";
        console.log(`Error in handleResendMail in useAuth, ${errorMsg}`);
        dispatch(setError(errorMsg));
        throw error;
    }
finally{
    dispatch(setLoading(false))
}
}


const handleForgetMail=async({email})=>{


    try {

        dispatch(setLoading(true))

        const data=await ForgetMail({email})
        console.log("ForgetMail success:", data);
        if (data?.user) dispatch(setUser(data.user))
        return data;
    } catch (error) {
        const errorMsg =
            error?.response?.data?.message ||
            error?.message ||
            "Failed to send password reset email.";
        console.log(`Error in handleForgetMail in useAuth: ${errorMsg}`);
        dispatch(setError(errorMsg));
        throw error;
    }
finally{
    dispatch(setLoading(false))
}
}


const handleForgetPassword=async function ({email,NewPassword}){
    
    try {
        dispatch(setLoading(true))
        
        const data=await ForgetPassword({email,NewPassword})
        console.log("ForgetPassword success:", data);
        if (data?.user) dispatch(setUser(data.user))
        return data;
    } catch (error) {
        const errorMsg =
            error?.response?.data?.message ||
            error?.message ||
            "Failed to update password.";
        console.log(`Error in handleForgetPassword in useAuth: ${errorMsg}`);
        dispatch(setError(errorMsg));
        throw error;
    }finally{
        dispatch(setLoading(false))
    }
}

const handleLogout=async()=>{


    try {

        dispatch(setLoading(true))
           const data =await Logout()
 
       dispatch(setUser(null))

    
    } catch (error) {
        
        console.log(`Error in handleLogout in useAuth ${error}`);
    }
finally{
    dispatch(setLoading(false))
}

}

const handleGetME=async ()=>{

    try {
        dispatch(setLoading(true))
        const data=await GetMe() 
          dispatch(setUser(data.user))
          return data.user
      
    } catch (error) {
        
        console.log(`Error in handleGetMe in useAuth ${error}`);


           
    }
    finally{
    dispatch(setLoading(false))
    }
}

const handleEditCustomerProfile = async (payload) => {
    try {
        dispatch(setLoading(true));
        const data = await EditCustomerProfile(payload);
        if (data?.user) {
            dispatch(setUser(data.user));
        }
        return data;
    } catch (error) {
        console.log(`Error in handleEditCustomerProfile in useAuth ${error}`);
        dispatch(setError(error?.response?.data?.message || error?.message));
        throw error;
    } finally {
        dispatch(setLoading(false));
    }
};


return   {
           handleRegister,
          handleLogin,
          handleResendMail,
          handleForgetMail,
          handleForgetPassword,
          handleLogout,
          handleGetME,
          handleEditCustomerProfile,
}
}