import { Router } from "express";
import { publishProject } from "../services/publish.service";


const router = Router();


router.post("/publish", async (req, res) => {

    try {

        const { version } = req.body;


        if (!version) {
            return res.status(400).json({
                success: false,
                message: "version is required"
            });
        }


        await publishProject(version);


        res.json({
            success: true,
            version
        });


    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message:
              error instanceof Error
              ? error.message
              : "Unknown error"
        });

    }

});


export default router;