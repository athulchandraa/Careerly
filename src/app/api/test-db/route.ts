import pool from "@/lib/db";
import { NextResponse } from "next/server";


export async function GET() {

    try{

        const[rows]=await pool.query("SELECT 1")

        return NextResponse.json({
            success:true,
            message:"MySQL Connection Successfully",
            data:rows
        })

    }catch(err){
        console.log("Connection Failed...");
        console.log(err);

        return NextResponse.json({
            success:false,
            message:"MySQL Connection Failed"
        },{status:500})
    }
    
}