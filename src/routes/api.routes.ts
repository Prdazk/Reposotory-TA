import { Router } from "express";
import path from "path";
import fs from "fs";
const router = Router();

router.get("/db/list", (req: any, res: any, next: any) => {
 try {
  const jsonPath = path.join(process.cwd(), "db", "traffic.json");
  const data = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
   const { ids } = req.query;
   const id = "cctv_" + ids
  const filtered = id
    ? data.filter((d: any) => d.cctv_id === id)
    : data;

  res.json({
    success: true,
    total: filtered.length,
    data: filtered
  });
 } catch(e: any){
  res.status(500).json({status: false, result: e.message});
 }
})
export default router;