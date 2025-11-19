const apiUrl = `https://142.93.172.196:5001`;

export const getVinDetailsByVinNumber = async (
  vinNum: string,
  email: string
) => {
  try {
    const res = await fetch(`/api2/freevin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ vin: vinNum, email }),
      next: { revalidate: 6000 },
    });
    // console.log(res);

    // return res;

    // if (!res.ok) {
    //     // This will activate the closest `error.js` Error Boundary
    //     throw new Error("Failed to fetch data");
    // }

    return res.json();
  } catch (error) {
    console.log(error);
    return null;
  }
};
