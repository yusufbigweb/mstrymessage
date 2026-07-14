import { resend } from "@/src/lib/resend";
import VerificationEmail from "@/emails/VerificationEmail";
import { ApiResponse } from "../types/ApiResponse";

export async function sendVerificationEmail(
    email: string,
    username: string,
    verifyCode: string
): Promise<ApiResponse>{
    try {
                await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: email,
        subject: 'Mystry Message | Verification Code',
        react: VerificationEmail({username, otp: verifyCode}),
        });

        return {sucess: true, message: "verification email send succesfully"}
        
    } catch (EmailError) {
        console.error("Error sending verification email", EmailError)
        return {sucess: false, message: "Failed to send verification email"}
    }
}