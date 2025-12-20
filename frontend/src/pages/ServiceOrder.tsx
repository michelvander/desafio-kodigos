import { useState } from "react";
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  Divider
} from "@mui/material";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { api } from "../services/api";
import Checklist from "../components/Checklist";
import PhotoUpload from "../components/PhotoUpload";

export default function ServiceOrder() {
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState<any>();
  const [equipmentOk, setEquipmentOk] = useState(false);
  const [areaClean, setAreaClean] = useState(false);
  const [testPerformed, setTestPerformed] = useState(false);

  async function save() {
    const form = new FormData();
    form.append("description", description);
    form.append("equipmentOk", String(equipmentOk));
    form.append("areaClean", String(areaClean));
    form.append("testPerformed", String(testPerformed));
    if (photo) form.append("photo", photo);
    const data = {
      description: description
    }
    await api.post("/os", form, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    })
    .then((response) => {
      alert("OS successfully created!")
    })
    .catch((err) => {
      alert("Error on create OS: " + err)
    });
    
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0d47a1, #1976d2)",
        display: "flex",
        justifyContent: "center",
        paddingTop: 6
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: "100%",
          maxWidth: 700,
          padding: 4,
          borderRadius: 2
        }}
      >
        {/* Cabeçalho */}
        <Box display="flex" alignItems="center" mb={2}>
          <AssignmentIcon sx={{ fontSize: 36, color: "#1976d2", mr: 1 }} />
          <Typography variant="h5" fontWeight="bold">
            New OS
          </Typography>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Descrição */}
        <Typography variant="subtitle1" fontWeight="bold" mb={1}>
          Activity description
        </Typography>

        <TextField
          multiline
          rows={4}
          fullWidth
          placeholder="Describe your activity..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Checklist */}
        <Box mt={4}>
          <Typography variant="subtitle1" fontWeight="bold" mb={1}>
            Checklist
          </Typography>
          <Checklist
            equipmentOk={equipmentOk}
            areaClean={areaClean}
            testPerformed={testPerformed}
            onChange={data => {
              setEquipmentOk(data.equipmentOk);
              setAreaClean(data.areaClean);
              setTestPerformed(data.testPerformed);
            }}
          />
        </Box>

        <Box mt={4}>
          <Typography variant="subtitle1" fontWeight="bold" mb={1}>
            Photo
          </Typography>
          <PhotoUpload onFile={setPhoto} />
        </Box>

        {/* Ações */}
        <Button
          variant="contained"
          fullWidth
          sx={{
            mt: 4,
            py: 1.3,
            backgroundColor: "#1976d2",
            "&:hover": {
              backgroundColor: "#115293"
            }
          }}
          onClick={save}
        >
          Save OS
        </Button>
      </Paper>
    </Box>
  );
}
