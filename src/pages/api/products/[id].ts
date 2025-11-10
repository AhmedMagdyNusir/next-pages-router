import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse<string>) {
  const { id } = req.query;

  switch (req.method) {
    case "GET":
      return res.status(201).send(`Product ID: ${id}`);

    case "PUT":
      return res.status(200).send(`Product ID: ${id} updated`);

    case "DELETE":
      return res.status(200).send(`Product ID: ${id} deleted`);

    default:
      res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
