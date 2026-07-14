import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/models/Users.model";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/src/helpers/sendVerificationEmail";

export async function POST (request: Request){
    await dbConnect()
    try {
        const {username, email, password} = await request.json()
        const exitingUserVerifiedByUsername = await UserModel.findOne({
            username,
            isVerified: true
        })

        if(exitingUserVerifiedByUsername){
            return Response.json({
                success: false,
                message: "Username is already taken"
            }, {status: 400})
        }

        const exitingUserByEmail = await UserModel.findOne({email})
        const VerifyCode = Math.floor(100000+Math.random()*90000).toString()

        if(exitingUserByEmail){
            if(exitingUserByEmail.isVerified){
                   return Response.json({
            success: false,
            message: "User alredy exist with this email"
           }, {status: 400})
        }
        else{
        const hasedPassword = await bcrypt.hash(password, 10)
        exitingUserByEmail.password = hasedPassword
        exitingUserByEmail.verifyCode =VerifyCode
        exitingUserByEmail.verifyCodeExpiry = new Date(Date.now()+3600000)

        await exitingUserByEmail.save()

        }
        }else{
            const hasedPassword = await bcrypt.hash(password, 10)
            const expiryDate = new Date()
            expiryDate.setHours(expiryDate.getHours()+1)

            

           const newUser = new UserModel({
            username,
            email,
            password:hasedPassword,
            verifyCode: VerifyCode,
            verifyCodeExpiry: expiryDate,
            isVerified: false,
            isAcceptingMessge: true,
            messages: []
            })

            await newUser.save()

            // send verification email
            const emailResponse = await sendVerificationEmail(
                email,
                username,
                VerifyCode
            )

            if(!emailResponse){
                return Response.json({
                    success: false,
                    message: "Email resend failed"
                }, {status: 500})
            }
             
        }

            return Response.json({
            success: true,
            message: "User resgister successfully. Please verify your email"
           }, {status: 201})

        // https://youtu.be/XMcepHVSBms?list=PLu71SKxNbfoBAaWGtn9GA2PTw0HO0tXzq&t=459


    } catch (error) {
        console.error("Error resgistring user", error)
        return Response.json(
            {
                success: false,
                message: "Error resgistring user"
            },
            {
                status: 500
            }
        )
    }
}