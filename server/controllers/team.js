import Team from "../models/Team.js";

export const createMember = async (req, res) => {
  try {
    const { name, email, role } = req.body;

    const member = await Team.create({ name, email, role });

    res.status(201).json(member);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMembers = async (req, res) => {
  try {
    const members = await Team.find()
      .populate("employeeRef", "name email department position approvalStatus")
      .sort({ createdAt: -1 });

    res.status(200).json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMember = async (req, res) => {
  try {
    await Team.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Member removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
