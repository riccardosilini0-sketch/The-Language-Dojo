/* =====================================================================
   Skill Development — task registry
   Every task is original material written for Language Dojo, in the formats of
   international A2–C1 exams. Content files call Skills.add({...}).

   Common fields
     id      unique, used in the address (#t-<id>) and for audio files
     skill   "reading" | "use" | "writing" | "listening" | "video"
     level   2 = A2 (Yellow belt) · 3 = B1 (Orange) · 4 = B2 (Green) · 5 = C1 (Blue)
     type    see below · title · topic · time (minutes)

   Reading
     rmc      text: [paragraphs], questions: [[question, [options], answer index, why]]
     gapped   text: [paragraphs with [1]…[6]], sentences: [[sentence, gap number or 0 = extra, why]]
     match    sections: [[letter, name, text]], statements: [[statement, letter, why]]
     cross    as match: four writers on one topic (C1 Advanced Part 6); statements ask who agrees or disagrees with whom
     notices  items: [[kind (sign, message, note, email, label, ad), text, [3 options], answer index, why]]
     paragraph gapped texts (C1 Advanced Part 7): gapped with whole paragraphs as the "sentences"
     Reading texts are also recorded: voice: an Azure voice name, or voices: [one for each section]. Use only Dragon HD
     voices ("en-GB-Ada:DragonHDLatestNeural"), mostly British, with some American ones.
   Use of English (gaps in the text are written {1}, {2}…)
     mcc      text, gaps: [[[options], answer index, why]]
              text may be a list of parts; a part that starts with "From: …" is shown as an email
     open     text, gaps: [[[accepted answers], why]]
     wf       text, gaps: [[STEM, [accepted answers], why]]
     kwt      words: "2–5" | "3–6", items: [[first sentence, KEY, start, end, [accepted], why]]
   Writing
     write    genre, words, prompt: [lines], input?: {title, lines}, notes?: [content points], notesLabel?,
              pictures?: [[image path, description]] (A2 Key Part 7 picture story),
              checklist: [..], language: [[function, [phrases]]], model: [[paragraph, comment]]
   Video Comprehension (skill "video", data/video.js): the same video types as Listening (vtf, vmc), plus
     vsentences  sentence completion with the exact words heard in the video: sentences as in "complete"
     video: {provider: "ted", slug, end, …} plays TED's own player (whole video); provider "youtube" plays a segment
   Listening (recorded with several Azure voices, in the format of the Cambridge exams)
     speakers: {name: voice}; script: [[speaker, line]]. "Woman#2" is a second woman (shown as "Woman");
     "[pause 3]" in a line is a silence of 3 seconds (not shown in the transcript). "{lead|led}": the transcript shows "lead",
     the voice says "led" (for words the voice would read wrongly). The recording can be played
     twice before checking; then the transcript opens. The last field of every answer is a quote: the words of the
     script that give the answer, shown in the explanation.
     lmc      questions: [[question, [options], answer index, why, quote]], heads?: {index: "Extract One: …"}
     lpic     questions: [[question, [[image, description] ×3], answer index, why, quote]] (A2 Key Part 1)
     complete notesTitle?, sentences: [[before, after, [accepted], why, quote]]
     lmatch   tasks: [{ ask, options: [[letter, text]], items: [[label, letter, why, quote]] }]
   ===================================================================== */
window.Skills = {
  tasks: [],
  add(...t) { this.tasks.push(...t); }
};
