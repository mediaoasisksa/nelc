export function buildAttendedStatement(data: {
    learnerEmail: string;
    learnerName: string;
  
    teacherName: string;
    teacherEmail: string;
  
    classId: string;
    className: string;
    durationSeconds: number;
  }) {
    return {
      actor: {
        mbox: `mailto:${data.learnerEmail}`,
        name: data.learnerName,
        objectType: "Agent"
      },
      verb: {
        id: "http://adlnet.gov/expapi/verbs/attended",
        display: { "en-US": "attended" }
      },
      object: {
        id: `https://yourapp.com/classes/${data.classId}`,
        definition: {
          name: { "en-US": data.className },
          type:
            "https://w3id.org/xapi/virtual-classroom/activity-types/virtual-classroom"
        },
        objectType: "Activity"
      },
      context: {
        instructor: {
          name: data.teacherName,
          mbox: `mailto:${data.teacherEmail}`
        },
        platform: process.env.NELC_PLATFORM,
        language: process.env.NELC_LANGUAGE
      },
      result: {
        completion: true,
        duration: secondsToISO(data.durationSeconds)
      },
      timestamp: new Date().toISOString()
    };
  }
  
  /* helper */
  function secondsToISO(seconds: number) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `PT${h}H${m}M${s}S`;
  }
  