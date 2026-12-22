import * as React from "react";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { ExportToolbar } from "@/features/export";
import { usePaperContent } from "@/hooks";
import { useAppStore } from "@/store/useAppStore";
import { QUESTION_TYPE } from "@/types";
import { Completion } from "./questions/Completion";
import { MultipleChoice } from "./questions/MultipleChoice";
import { SingleChoice } from "./questions/SingleChoice";
import { Subjective } from "./questions/Subjective";

function PaperSkeleton() {
  return (
    <Box sx={{ p: 3 }}>
      {[1, 2, 3].map((n) => (
        <Box key={n} sx={{ mb: 3 }}>
          <Skeleton width="60%" height={28} />
          <Skeleton width="90%" height={22} sx={{ mt: 1 }} />
          <Skeleton width="80%" height={22} />
          <Skeleton width="75%" height={22} />
        </Box>
      ))}
    </Box>
  );
}

export function PaperViewer() {
  const selectedCourse = useAppStore((s) => s.selectedCourse);
  const selectedContent = useAppStore((s) => s.selectedContent);
  const { paper, loading, hasQuestions } = usePaperContent();
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [selectedContent, paper]);

  const exportTitle =
    selectedCourse && selectedContent
      ? `${selectedCourse.name} - ${selectedContent.name}`
      : "";

  const objectiveList = paper.objectiveQList ?? [];
  const subjectiveList = paper.subjectiveQList ?? [];

  return (
    <Box
      ref={scrollContainerRef}
      sx={{ flex: 1, height: "100%", overflow: "auto" }}
    >
      {loading ? (
        <PaperSkeleton />
      ) : (
        <>
          {hasQuestions && (
            <ExportToolbar title={exportTitle} mocPaperDto={paper} />
          )}

          {!hasQuestions && (
            <Typography
              color="text.secondary"
              sx={{ textAlign: "center", py: 8 }}
            >
              {selectedContent
                ? "该测验/作业暂无题目数据"
                : "请从左侧选择测验、作业或考试查看答案"}
            </Typography>
          )}

          <Box>
            {objectiveList.map((question, idx) => {
              const index = idx + 1;
              switch (question.type) {
                case QUESTION_TYPE.SINGLE_CHOICE:
                case QUESTION_TYPE.TRUE_FALSE:
                  return (
                    <SingleChoice
                      key={question.id}
                      index={index}
                      question={question}
                    />
                  );
                case QUESTION_TYPE.MULTIPLE_CHOICE:
                  return (
                    <MultipleChoice
                      key={question.id}
                      index={index}
                      question={question}
                    />
                  );
                case QUESTION_TYPE.COMPLETION:
                  return (
                    <Completion
                      key={question.id}
                      index={index}
                      question={question}
                    />
                  );
                default:
                  return null;
              }
            })}

            {subjectiveList.map((question, idx) => (
              <Subjective
                key={question.id}
                index={objectiveList.length + idx + 1}
                question={question}
              />
            ))}
          </Box>
        </>
      )}
    </Box>
  );
}
