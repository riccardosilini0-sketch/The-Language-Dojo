/* =====================================================================
   Real-Life English & Dialogues — lesson format and registry
   Every dialogue is original material written for Language Dojo. Each lesson
   starts from one conversation and goes through seven steps:
     A dialogue · B listening · C vocabulary · D expressions · E natural English · F practice · G role play
   Content files call RL.add({...}); the order of the files in index.html is the order of the path.

   Lesson
     id        unique, used in the address (#l-<id>) and for the audio files
     band      "A2" | "A2+" | "B1" | "B1+" | "B2"      level: belt number (2 A2, 3 B1, 4 B2)
     title, theme (Social life, Travel, Study, Work…), time (minutes for the whole lesson)
     situation one or two sentences: where we are, who is talking, what they want
     skills    [what the student learns to do] – shown on the lesson card
     speakers  { Name: { voice: Azure voice name, role: "who this person is" } }
     lines     [[speaker, text]] – key expressions are marked {like this} (highlighted on request)

   B · listening: [activity]   F · practice: [activity]
     every activity: { type, title, instr?, items }
     mc       items: [[question, [options], answer index, why]]          (also: intentions, best response, most natural)
     tf       items: [[statement, true | false | null (the speakers don't say), why]]   ns: true shows the third button
     match    options: [[key, text]], items: [[item, key, why]]
     gaps     items: [[before, [accepted answers], after, why, line?]]   (line: number of the dialogue line, to replay it)
     order    items: [[speaker, line]] in the right order; shown mixed up (rebuild a short exchange)
     rewrite  items: [[situation or sentence, [accepted answers], why]]  (typed answer; the first answer is the model)
     kind     the heading type: a key of DojoEx.TYPE (assets/js/exercises.js)

   C · vocab:       [[English, Italian, meaning in this conversation, another example]]
   D · expressions: [{ fn: communicative function, note: use and register, items: [[expression, comment?]] }]
   E · natural:     [[expression, kind, meaning, in the dialogue, Italian equivalent, another example]]
                    kind: "phrasal verb" | "idiom" | "collocation" | "spoken English" | "fixed phrase"
   G · roleplays:   [{ title, situation, goal, roles: [{ name, brief: [..] }], twist, language: [..], variant? }]
                    twist: the problem that makes the conversation interesting (given to one role, or to both)
   ===================================================================== */
window.RL = {
  bands: [
    { id: "A2", level: 2, name: "Basic Communication",
      desc: "Everyday, predictable situations: meeting people, getting around, shopping, making plans. Short, natural turns and the fixed phrases that make them work." },
    { id: "A2+", level: 2, name: "Basic Communication +",
      desc: "Longer exchanges with a small problem to solve: describing, explaining what happened, organising things with other people." },
    { id: "B1", level: 3, name: "Independent Communication",
      desc: "Keep a conversation going, explain a problem, give and justify opinions, deal with the unexpected." },
    { id: "B1+", level: 3, name: "Independent Communication +",
      desc: "Meetings, interviews and delicate conversations: propose, object, persuade and find a compromise." },
    { id: "B2", level: 4, name: "Effective and Flexible Communication",
      desc: "Less predictable situations: negotiate, argue a case, mediate and react spontaneously, with the right tone." }
  ],
  lessons: [],
  add(...l) { this.lessons.push(...l); }
};
