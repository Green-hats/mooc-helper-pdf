import Box from "@mui/material/Box";
import SingleChoice from "./questions/SingleChoice";
import MultipleChoice from "./questions/MultipleChoice";
import Completion from "./questions/Completion";

export default function Paper({ mocPaperDto }: { mocPaperDto: MocPaperDto }) {
  const list = mocPaperDto.objectiveQList ?? [];

  return (
    <Box>
      {list.map((objectiveQ, idx) => {
        const index = idx + 1;
        switch (objectiveQ.type) {
          case 1:
          case 4:
            return (
              <SingleChoice
                key={objectiveQ.id}
                index={index}
                question={objectiveQ}
              />
            );
          case 2:
            return (
              <MultipleChoice
                key={objectiveQ.id}
                index={index}
                question={objectiveQ}
              />
            );
          case 3:
            return (
              <Completion
                key={objectiveQ.id}
                index={index}
                question={objectiveQ}
              />
            );
          default:
            return null;
        }
      })}
    </Box>
  );
}
