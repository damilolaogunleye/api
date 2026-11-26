export default async function handler(req, res) {

    const APP_ID = process.env.ADZUNA_APP_ID;
    const APP_KEY = process.env.ADZUNA_APP_KEY;

    const keywords =
        req.query.q ||
        "Business Change Manager";

    const response =
        await fetch(
            `https://api.adzuna.com/v1/api/jobs/gb/search/1?app_id=${APP_ID}&app_key=${APP_KEY}&what=${encodeURIComponent(keywords)}&results_per_page=20`
        );

    const data =
        await response.json();

    res.status(200).json(data.results);
}
