import express from "express";

const app = express();
app.use(express.json());

const FULL_NAME = "shreyakumari";
const DOB = "09072004";
const EMAIL = "shreyakumari.2022@vitbhopal.ac.in";
const ROLL_NUMBER = "22BSA10289";

function alternateCapsReverse(str) {
  let reversed = str.split("").reverse().join("");
  let result = "";
  for (let i = 0; i < reversed.length; i++) {
    result += i % 2 === 0 ? reversed[i].toUpperCase() : reversed[i].toLowerCase();
  }
  return result;
}

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;

    if (!data || !Array.isArray(data)) {
      return res.status(400).json({ is_success: false, message: "Invalid input" });
    }

    const odd_numbers = [];
    const even_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let sum = 0;
    let alphaString = "";

    data.forEach(item => {
      if (/^\d+$/.test(item)) {
        let num = parseInt(item);
        if (num % 2 === 0) {
          even_numbers.push(item);
        } else {
          odd_numbers.push(item);
        }
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        alphaString += item;
      } else {
        special_characters.push(item);
      }
    });

    const response = {
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string: alternateCapsReverse(alphaString)
    };

    return res.status(200).json(response);
  } catch (err) {
    return res.status(500).json({ is_success: false, message: err.message });
  }
});

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Server is running. Use POST /bfhl to test.");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
