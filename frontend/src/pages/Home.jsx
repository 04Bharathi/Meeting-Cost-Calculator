import React, { useState } from "react";
import axios from "axios";

const Home = () => {

  const [duration, setDuration] = useState(60);

  const [agenda, setAgenda] = useState("");

  const [attendees, setAttendees] = useState([
    {
      name: "",
      hourlyCost: ""
    }
  ]);

  const [totalCost, setTotalCost] = useState(0);

  const [recommendation, setRecommendation] = useState("");

  const [score, setScore] = useState(0);

  const handleChange = (
    index,
    field,
    value
  ) => {

    const updated = [...attendees];

    updated[index][field] = value;

    setAttendees(updated);
  };

  const addAttendee = () => {

    setAttendees([
      ...attendees,
      {
        name: "",
        hourlyCost: ""
      }
    ]);
  };

  const removeAttendee = (index) => {

    const updated =
      attendees.filter(
        (_, i) => i !== index
      );

    setAttendees(updated);
  };

  const analyzeMeeting = async () => {

    try {

      const costRes =
        await axios.post(
          "http://localhost:5000/api/meetings/calculate",
          {
            duration,
            attendees
          }
        );

      const cost =
        costRes.data.totalCost;

      setTotalCost(cost);

      const recommendationRes =
        await axios.post(
          "http://localhost:5000/api/meetings/recommendation",
          {
            agenda,
            totalCost: cost
          }
        );

      setRecommendation(
        recommendationRes.data.recommendation
      );

      setScore(recommendationRes.data.score)

    } catch (error) {

      console.log(error);

      alert("Something went wrong");
    }
  };

  const costPerMinute = duration > 0 ? (totalCost / duration).toFixed(2) : 0;

  return (
    <div className="max-w-4xl mx-auto my-10 p-8 bg-white shadow-xl rounded-2xl"
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "20px"
      }}
    >
      <h1 className="text-4xl font-bold text-center text-slate-800 mb-6">
        Meeting Cost Calculator
      </h1>

      <hr />

      <div className="mb-6">
        <label className="block text-lg font-semibold mb-2">
          Meeting Duration (minutes)
        </label>

        <br />

        <input
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="number"
          value={duration}
          onChange={(e) =>
            setDuration(e.target.value)
          }
        />
      </div>

      <br />

      <h2 className="text-2xl font-semibold mb-4">Attendees</h2>

      {
        attendees.map(
          (person, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row gap-3 mb-3"
              style={{
                marginBottom: "10px"
              }}
            >
              <input
                type="text"
                placeholder="Name"
                className="flex-1 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={person.name}
                onChange={(e) =>
                  handleChange(
                    index,
                    "name",
                    e.target.value
                  )
                }
              />

              <input
                type="number"
                placeholder="Hourly Cost"
                value={person.hourlyCost}
                className="flex-1 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) =>
                  handleChange(
                    index,
                    "hourlyCost",
                    e.target.value
                  )
                }
                style={{
                  marginLeft: "10px"
                }}
              />

              <button
                onClick={() =>
                  removeAttendee(index)
                }
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg transition"
                style={{
                  marginLeft: "10px"
                }}
              >
                Remove
              </button>
            </div>
          )
        )
      }

      <button 
      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition"
      onClick={addAttendee}>
        Add Attendee
      </button>

      <br />
      <br />

      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-3">Agenda</h2>

        <textarea
          rows="4"
          cols="50"
          value={agenda}
          onChange={(e) =>
            setAgenda(e.target.value)
          }
          placeholder="Enter meeting agenda..."
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <br />

      <button
        onClick={analyzeMeeting}
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition"
      >
        Analyze Meeting
      </button>

      <hr className="my-8" />

      <h2 className="text-lg font-semibold">
        Total Cost:
        {" "}
        ₹{totalCost}
      </h2>

      <h3 className="text-lg font-semibold">
        Cost Per Minute:
        ₹{costPerMinute}
      </h3>

      <h3 className="text-lg font-semibold">
        Meeting Score:
        {score}/100
      </h3>

      <h2 className="text-xl font-semibold mb-2 text-blue-800">
        Recommendation
      </h2>

      <p className="text-slate-700 leading-relaxed">
        {recommendation}
      </p>

    </div>
  );
};

export default Home;