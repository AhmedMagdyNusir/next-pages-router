// Using Next.js, you can create API routes like the following example.

import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(
  req: NextApiRequest, // The body of NextApiRequest is 'any' because the client may include any payload. You should validate the type/shape of the body at runtime before using it.
  res: NextApiResponse<string>
) {
  switch (req.method) {
    case "POST":
      return res.status(201).send("Product created");

    case "GET":
      return res.status(200).send("Products list");

    default:
      res.setHeader("Allow", ["GET", "POST"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

// Some Request Helpers
// console.log(req.query); // By default it is an empty object
// console.log(req.cookies); // By default it is an empty object
// console.log(req.body); // By default it is null

// Some Response Helpers
// res.status(200) // Sets the status code of the response
// res.json({ name: "John Doe" }) // Sends a JSON response
// res.send("Hello World") // Sends a string, JSON, or Buffer response
// res.redirect(301, "/new-url") // Redirects the request to a different URL
// res.end() // Ends the response process
