
const makeMaterial = (id, course, title, description, type, sections) => ({
  id,
  course,
  title,
  description,
  type,
  content: (
    type === "Free"
      ? sections.slice(0, 5)
      : sections
  ).join("\n\n")
});

export const studyMaterials = [
  // =====================================================
  // GST 211 — FREE MATERIAL 1
  // =====================================================
  makeMaterial(
    "gst211-01",
    "GST 211",
    "Introduction to Peace and Conflict Resolution",
    "An introduction to peace, conflict, its nature, forms, causes and importance in society.",
    "Free",
    [
      `GST 211: PEACE AND CONFLICT RESOLUTION

INTRODUCTION

Peace and conflict are important aspects of human society. Every community, organisation and nation experiences disagreements at different times. These disagreements may arise from differences in beliefs, interests, values, resources, expectations or political ambitions.

Conflict is not always destructive. When properly managed, it can reveal problems, encourage dialogue, improve relationships and bring about positive changes. However, when ignored or handled violently, conflict can destroy lives, property, institutions and relationships.

Peace and conflict resolution therefore involve understanding why disagreements occur and developing acceptable methods of preventing violence, managing disputes and building stable relationships.

LEARNING OBJECTIVES

At the end of this material, students should be able to:
1. Define peace and conflict.
2. Identify different forms of conflict.
3. Explain the causes of conflict.
4. Distinguish between negative and positive peace.
5. Explain the importance of peace in society.
6. Identify the effects of violent conflict.`,

      `1. MEANING OF CONFLICT

Conflict is a situation in which two or more individuals or groups perceive that their interests, needs, values, goals or opinions are incompatible.

Conflict may occur between friends, family members, students, communities, political parties, religious groups or nations.

For example, two students may disagree about how to complete a group assignment. Two communities may disagree over ownership of farmland. Political parties may disagree over government policies.

Conflict does not necessarily mean physical fighting. It may involve disagreement, competition, tension, protest or opposing demands.

Important characteristics of conflict include:
- The involvement of two or more parties.
- Differences in interests, opinions or expectations.
- Perception that one party's needs may be threatened.
- The possibility of cooperation or confrontation.
- The need for some form of management or resolution.`,

      `2. MEANING OF PEACE

Peace is a condition in which individuals and groups can live together with security, justice, respect, cooperation and freedom from violence.

Peace is more than the absence of fighting. A society may have no open warfare but still experience discrimination, oppression, extreme poverty and injustice.

True peace requires institutions and relationships that allow people to enjoy their rights, express their opinions, settle disagreements peacefully and participate in society.

Peace encourages:
- Safety and protection of human life.
- Respect for human rights.
- Social cooperation.
- Political stability.
- Economic development.
- Equal opportunities.
- Tolerance and mutual understanding.`,

      `3. NEGATIVE PEACE

Negative peace refers to the absence or reduction of direct violence.

For example, two communities that previously fought may sign an agreement and stop attacking each other. This represents an improvement because immediate violence has stopped.

However, the causes of their disagreement may remain unresolved. They may still experience discrimination, inequality, mistrust or competition over resources.

Negative peace is important because it creates an opportunity to stop immediate violence. Nevertheless, it may not be sufficient to create a lasting peaceful society.

Examples include:
- A ceasefire between opposing armed groups.
- An agreement to stop violent demonstrations.
- The end of fighting between neighbouring communities.
- A temporary suspension of hostilities during negotiations.`,

      `4. POSITIVE PEACE

Positive peace refers to the existence of social conditions that promote justice, fairness, cooperation, security and human development.

It involves addressing the deeper conditions that may produce violence and instability.

A community demonstrates positive peace when people have access to education, healthcare, employment, justice and opportunities to participate in decision-making.

Positive peace requires:
- Fair treatment of citizens.
- Respect for human rights.
- Responsible leadership.
- Equal opportunities.
- Access to essential services.
- Effective institutions.
- Respect for cultural and religious differences.

Negative peace stops immediate violence, while positive peace works towards the conditions that make lasting peace possible.`,

      `5. DIFFERENCES BETWEEN POSITIVE AND NEGATIVE PEACE

Negative peace:
- Focuses mainly on the absence of direct violence.
- May be temporary.
- Can exist while injustice remains.
- Often involves ceasefires and security arrangements.
- Does not always resolve the root causes of conflict.

Positive peace:
- Focuses on justice, cooperation and social well-being.
- Seeks long-term stability.
- Addresses structural inequalities.
- Encourages inclusive institutions.
- Works towards sustainable relationships.

Both forms are important. Stopping immediate violence may be necessary before deeper social reforms can take place.`,

      `6. TYPES OF CONFLICT

Conflict can be classified according to the parties involved and the nature of their disagreement.

A. Intrapersonal conflict

This occurs within an individual. It may involve difficult decisions, competing desires, fear or uncertainty.

Example: A student is confused about whether to accept a job or continue with further education.

B. Interpersonal conflict

This occurs between two or more individuals.

Example: Two friends disagree over a misunderstanding.

C. Intragroup conflict

This occurs among members of the same group.

Example: Members of a student association disagree over how to spend its funds.

D. Intergroup conflict

This occurs between different groups.

Example: Two communities disagree over a boundary.

E. National conflict

This involves serious disagreements within a country, sometimes involving political, ethnic, economic or social interests.

F. International conflict

This occurs between countries or international actors. It may involve territory, trade, security or diplomatic disagreements.`,

      `7. OTHER FORMS OF CONFLICT

Political conflict: Disagreement over political power, leadership, government policies or elections.

Economic conflict: Competition over money, employment, markets, land and other resources.

Religious conflict: Disagreement involving religious beliefs, practices, leadership or perceived religious interests.

Ethnic conflict: Tension involving ethnic identity, discrimination, political representation or competition.

Social conflict: Disagreement arising from social relationships, status, customs or unequal treatment.

Environmental conflict: Disputes involving access to natural resources, pollution, environmental damage or land use.

These categories may overlap. A conflict that appears religious may also involve political power, economic interests or historical grievances.`,

      `8. CAUSES OF CONFLICT

Conflict usually has several causes rather than one isolated cause.

Common causes include:

1. Competition over scarce resources.
2. Poor communication.
3. Misunderstanding and misinformation.
4. Inequality and discrimination.
5. Unemployment and poverty.
6. Political rivalry.
7. Religious intolerance.
8. Ethnic prejudice.
9. Poor leadership.
10. Corruption and abuse of power.
11. Historical grievances.
12. Unclear laws and boundaries.

Understanding the causes of conflict helps people select suitable solutions. Treating only the visible disagreement may allow the underlying problem to continue.`,

      `9. SCARCE RESOURCES AS A CAUSE OF CONFLICT

Resources include land, water, money, employment opportunities, minerals, food and political positions.

When people believe that resources are distributed unfairly, competition may develop.

For example, two farming communities may depend on the same river for irrigation. During a period of drought, disagreement may arise over how much water each community can use.

Possible solutions include:
- Transparent allocation rules.
- Community consultations.
- Fair resource-sharing agreements.
- Joint management committees.
- Independent mediation.
- Effective monitoring.

Resource conflicts are easier to prevent when access and responsibilities are clearly understood.`,

      `10. POOR COMMUNICATION AND MISUNDERSTANDING

Poor communication can create conflict even when parties do not have fundamentally different interests.

Rumours, incomplete information, insulting language and assumptions may cause people to misunderstand one another.

For example, a student may believe that a class representative deliberately excluded them from an important meeting. The representative may simply have used an outdated contact list.

Effective communication can reduce such problems through:
- Asking questions before making accusations.
- Listening carefully.
- Confirming information.
- Using respectful language.
- Avoiding rumours.
- Explaining decisions clearly.`,

      `11. EFFECTS OF CONFLICT

Conflict can produce positive or negative effects depending on its nature and management.

Negative effects:
- Loss of human lives.
- Destruction of property.
- Displacement of people.
- Fear and insecurity.
- Interrupted education.
- Economic hardship.
- Family separation.
- Distrust among communities.
- Reduced investment.
- Social instability.

Potential positive effects of constructive disagreement:
- Identification of hidden problems.
- Improved policies.
- Better communication.
- Innovation.
- Increased participation.
- Correction of unfair practices.

The goal is not to eliminate every disagreement but to prevent disagreements from developing into destructive violence.`,

      `12. CONFLICT AND DEVELOPMENT

Development involves improvements in people's quality of life, opportunities, institutions and economic conditions.

Violent conflict can undermine development by destroying infrastructure, discouraging investment, interrupting education and diverting public resources away from essential services.

For example, a community experiencing repeated violence may find it difficult to attract teachers, healthcare workers and businesses.

Peace supports development by creating an environment where people can:
- Attend school regularly.
- Establish businesses.
- Invest in agriculture.
- Access healthcare.
- Participate in government.
- Build social relationships.

Peace and development reinforce each other. Development programmes should also be fair and inclusive to avoid creating new grievances.`,

      `13. CONFLICT PREVENTION

Conflict prevention refers to actions taken to stop disputes from escalating into violence or serious instability.

Prevention may include:
- Early identification of warning signs.
- Community dialogue.
- Fair distribution of resources.
- Responsible public communication.
- Peace education.
- Effective law enforcement.
- Inclusive decision-making.
- Timely response to complaints.

Prevention is often less costly than responding after violence has occurred.

A school, for example, can prevent student conflict by establishing clear rules, encouraging respectful discussion and providing fair procedures for handling complaints.`,

      `14. CONFLICT MANAGEMENT

Conflict management involves controlling or containing disagreements so that they do not produce unacceptable harm.

Management does not always mean that every disagreement has been permanently resolved.

Examples include:
- Separating parties temporarily during a heated argument.
- Establishing communication rules.
- Agreeing to suspend hostile actions.
- Creating a temporary resource-sharing arrangement.
- Appointing a neutral person to supervise discussions.

Conflict management is useful when immediate safety is the priority or when parties are not yet ready to resolve the deeper issues.`,

      `15. CONFLICT RESOLUTION

Conflict resolution refers to efforts to address the issues responsible for a disagreement and reach an acceptable outcome.

It may involve negotiation, mediation, arbitration, dialogue or other peaceful procedures.

A successful resolution should consider the interests and legitimate concerns of the parties.

For example, if two student groups disagree over the use of a classroom, they may negotiate a timetable that gives each group fair access.

Conflict resolution is more sustainable when parties participate voluntarily, understand the agreement and believe that the outcome is fair.`,

      `16. CONFLICT TRANSFORMATION

Conflict transformation goes beyond settling an immediate dispute. It seeks to change harmful relationships, attitudes, institutions and structures that sustain conflict.

It may involve:
- Rebuilding trust.
- Reforming unfair institutions.
- Improving access to justice.
- Addressing discrimination.
- Creating inclusive decision-making systems.
- Encouraging reconciliation.
- Supporting long-term cooperation.

For example, resolving a land disagreement may require more than dividing farmland. It may also require a joint community committee, clear land records and continuing dialogue.`,

      `17. THE ROLE OF EDUCATION IN PEACE

Education helps individuals understand differences, respect rights and resolve disagreements without violence.

Peace education teaches:
- Tolerance.
- Empathy.
- Cooperation.
- Respect for diversity.
- Critical thinking.
- Non-violent communication.
- Responsible citizenship.

Schools can promote peace through classroom discussions, student associations, inclusive activities and fair disciplinary procedures.

Teachers also serve as role models. They should address disagreements impartially and discourage discrimination, humiliation and bullying.`,

      `18. THE ROLE OF GOVERNMENT AND CITIZENS

Government has a responsibility to protect lives, maintain law and order, provide justice and create conditions that support peaceful coexistence.

Government responsibilities include:
- Protecting constitutional rights.
- Maintaining fair institutions.
- Preventing discrimination.
- Providing essential services.
- Supporting dialogue.
- Ensuring accountability.

Citizens also contribute to peace by obeying lawful rules, respecting others, rejecting violence, reporting credible threats and participating constructively in community affairs.

Peacebuilding is a shared responsibility.`,

      `19. PRINCIPLES OF PEACEFUL COEXISTENCE

Peaceful coexistence means living together respectfully despite differences.

Important principles include:

Tolerance: Accepting that other people may hold different beliefs.

Respect: Recognising the dignity and rights of others.

Justice: Treating people fairly and providing remedies when rights are violated.

Dialogue: Discussing differences through communication.

Empathy: Trying to understand another person's experience.

Cooperation: Working together towards shared goals.

Non-discrimination: Avoiding unfair treatment based on identity or background.

These principles are useful in families, schools, workplaces and communities.`,

      `20. SUMMARY AND REVISION

Peace is not simply the absence of fighting. It also involves justice, security, dignity and cooperation.

Conflict is a disagreement involving incompatible interests, values, needs or goals. It can occur within individuals, between individuals, within groups, between groups and between nations.

Major causes include competition over resources, poor communication, inequality, discrimination, political rivalry and poor leadership.

Conflict prevention seeks to stop escalation. Conflict management controls harmful situations. Conflict resolution addresses the issues in dispute. Conflict transformation seeks deeper changes in relationships and institutions.

REVISION QUESTIONS

1. Define peace and conflict.
2. Explain negative peace and positive peace.
3. Identify five types of conflict.
4. Discuss six causes of conflict.
5. Explain five negative effects of violent conflict.
6. Distinguish between conflict management and conflict resolution.
7. Explain the role of education in peacebuilding.

KEY TERMS

Conflict, peace, negative peace, positive peace, prevention, management, resolution, transformation, tolerance, coexistence and development.`
    ]
  ),

  // =====================================================
  // GST 211 — FREE MATERIAL 2
  // =====================================================
  makeMaterial(
    "gst211-02",
    "GST 211",
    "Communication, Conflict Prevention and Peaceful Coexistence",
    "Practical approaches to communication, tolerance, dialogue, citizenship and preventing disputes.",
    "Free",
    [
      `GST 211: COMMUNICATION, CONFLICT PREVENTION AND PEACEFUL COEXISTENCE

INTRODUCTION

Many conflicts begin or become worse because people fail to communicate effectively. People may interpret statements incorrectly, spread unverified information or respond emotionally to disagreements.

Peaceful coexistence requires individuals and groups to communicate respectfully, recognise differences and use acceptable methods to settle disputes.

This material examines communication, listening, tolerance, dialogue, citizenship and practical conflict-prevention methods.

LEARNING OBJECTIVES

Students should be able to:
1. Explain the relationship between communication and conflict.
2. Identify barriers to effective communication.
3. Explain the meaning of tolerance and empathy.
4. Describe peaceful methods of handling disagreements.
5. Identify early warning signs of conflict.
6. Explain the responsibilities of citizens in maintaining peace.`,

      `1. MEANING OF COMMUNICATION

Communication is the process through which information, ideas, feelings and messages are exchanged between individuals or groups.

Communication may be verbal or non-verbal.

Verbal communication uses spoken or written words. Examples include classroom discussions, letters, meetings and telephone conversations.

Non-verbal communication includes facial expressions, gestures, posture, eye contact and tone of voice.

Effective communication requires more than sending a message. The receiver must understand the intended meaning, and there should be an opportunity to ask questions or provide feedback.`,

      `2. IMPORTANCE OF COMMUNICATION IN CONFLICT PREVENTION

Communication helps people clarify expectations, correct misunderstandings and identify shared interests.

For example, a student who feels unfairly treated by a lecturer may seek clarification respectfully instead of immediately spreading accusations.

Effective communication:
- Reduces rumours.
- Encourages trust.
- Makes expectations clear.
- Helps parties identify common interests.
- Provides opportunities for correction.
- Supports negotiation.
- Reduces unnecessary hostility.

Communication is particularly important in diverse societies where individuals may have different languages, customs, beliefs and expectations.`,

      `3. BARRIERS TO EFFECTIVE COMMUNICATION

Barriers are factors that prevent messages from being sent, received or understood properly.

Common barriers include:

Language differences: Parties may not understand the language being used.

Emotional reactions: Anger, fear or frustration may prevent careful listening.

Stereotyping: Assumptions about a group may affect how its members are understood.

Poor listening: A person may concentrate on preparing a reply instead of understanding the speaker.

Noise: Physical distractions may make communication difficult.

Misinformation: False or incomplete information may distort understanding.

Cultural differences: Gestures and expressions may have different meanings in different communities.

These barriers can be reduced through patience, clarification and respectful communication.`,

      `4. ACTIVE LISTENING

Active listening means giving careful attention to another person and making a genuine effort to understand the message.

It involves:
- Allowing the speaker to finish.
- Avoiding unnecessary interruptions.
- Maintaining appropriate attention.
- Asking relevant questions.
- Summarising important points.
- Checking whether the interpretation is correct.

Example:

A student says, "I feel that I was ignored during the group assignment."

An active listener might respond, "You felt excluded when the group made decisions without consulting you. Can you explain what happened?"

This response encourages explanation rather than immediate confrontation.`,

      `5. NON-VIOLENT COMMUNICATION

Non-violent communication is an approach to expressing needs and concerns without insults, threats or unnecessary blame.

A useful structure is:
1. Describe the observation.
2. Explain the feeling.
3. Identify the need.
4. Make a respectful request.

Example:

Instead of saying, "You are always selfish and never allow anyone to speak," a person may say, "During our meetings, I have noticed that I rarely get an opportunity to contribute. I feel excluded because participation matters to me. Can we allow everyone time to speak?"

The second statement focuses on behaviour and needs rather than attacking a person's identity.`,

      `6. TOLERANCE

Tolerance is the willingness to respect the rights and dignity of people whose beliefs, cultures, opinions or practices differ from one's own.

Tolerance does not require people to agree with everything others believe. It requires them to avoid unjust discrimination and respect the lawful rights of others.

Tolerance promotes:
- Social harmony.
- Mutual respect.
- Cooperation.
- Cultural understanding.
- Religious freedom.
- Peaceful disagreement.

A tolerant society allows people to express different opinions without being subjected to intimidation or violence.`,

      `7. EMPATHY

Empathy is the ability to understand or appreciate another person's feelings, experiences or point of view.

It helps people recognise that others may have legitimate concerns even when they disagree.

For example, a community leader negotiating a market relocation should consider the concerns of traders who depend on the market for their livelihood.

Empathy does not mean accepting every demand. It means listening carefully and considering the human impact of decisions.

Empathy can reduce hostility and make peaceful solutions easier to achieve.`,

      `8. PREJUDICE, STEREOTYPING AND DISCRIMINATION

Prejudice is an unfair attitude or judgement towards a person or group, often formed without sufficient knowledge.

Stereotyping involves assigning generalised characteristics to people because they belong to a particular group.

Discrimination occurs when people are treated unfairly because of identity or group membership.

These behaviours can create mistrust and resentment.

Examples include refusing to consider a qualified applicant because of ethnic background or assuming that all members of a religious group behave in the same way.

Peaceful societies should promote equal treatment, evidence-based judgement and respect for human dignity.`,

      `9. DIALOGUE

Dialogue is a structured or informal exchange of views intended to improve understanding and explore solutions.

Unlike hostile argument, constructive dialogue encourages participants to listen, explain their concerns and consider different perspectives.

Successful dialogue requires:
- Respectful participation.
- Clear communication.
- Willingness to listen.
- Honest information.
- Inclusion of relevant stakeholders.
- Patience.
- Freedom from intimidation.

Dialogue does not guarantee immediate agreement. Its value may lie in rebuilding communication and identifying areas where cooperation is possible.`,

      `10. EARLY WARNING SIGNS OF CONFLICT

Early warning signs are indicators that tension may be increasing.

Examples include:
- Increasing threats or hostile language.
- Repeated rumours.
- Growing mistrust.
- Intimidation of individuals.
- Unresolved community complaints.
- Sudden breakdown of communication.
- Discriminatory public statements.
- Increased competition over scarce resources.
- Repeated confrontations.

An early warning sign does not automatically prove that violence will occur. It should encourage careful investigation and appropriate preventive action.

Communities should establish safe ways for people to report concerns without fear of retaliation.`,

      `11. EARLY RESPONSE AND CONFLICT PREVENTION

Early response involves taking appropriate action when warning signs are identified.

Possible actions include:
- Verifying information before reacting.
- Contacting trusted community representatives.
- Arranging dialogue.
- Protecting people who may be at risk.
- Addressing legitimate complaints.
- Providing accurate public information.
- Referring serious threats to appropriate authorities.

Early response should be impartial and proportionate. Authorities should avoid actions that unfairly target entire communities.

Prevention works best when local people participate in identifying problems and designing solutions.`,

      `12. PEACEFUL METHODS OF HANDLING DISAGREEMENTS

People can handle disagreements through:

Discussion: Parties explain their views directly.

Negotiation: Parties communicate to reach an agreement.

Mediation: A neutral third party assists communication.

Conciliation: A third party helps improve relations and may suggest settlement options.

Arbitration: An agreed neutral decision-maker considers the dispute and gives a decision.

Formal adjudication: A court or other authorised body determines the dispute under applicable law.

The most appropriate method depends on the nature of the dispute, the parties' wishes, safety concerns and applicable legal requirements.`,

      `13. RESPONSIBLE CITIZENSHIP

Citizens contribute to peace through their behaviour and participation in society.

Responsible citizenship includes:
- Respecting the rights of others.
- Obeying lawful rules.
- Rejecting violence.
- Participating in community affairs.
- Protecting public property.
- Reporting credible threats.
- Avoiding the spread of false information.
- Respecting lawful differences of opinion.

Citizens should also hold public institutions accountable through lawful and peaceful procedures.

Peace cannot depend only on government. Individuals, families, schools, organisations and communities all have responsibilities.`,

      `14. THE ROLE OF THE FAMILY

The family is one of the earliest environments in which people learn values and social behaviour.

Families promote peace by teaching children:
- Respect.
- Honesty.
- Patience.
- Sharing.
- Fairness.
- Emotional control.
- Responsibility.
- Respect for differences.

Parents and guardians should model peaceful disagreement. When children observe adults resolving problems through discussion rather than violence, they learn constructive methods of handling conflict.`,

      `15. THE ROLE OF SCHOOLS AND UNIVERSITIES

Educational institutions bring together students and staff from different backgrounds.

They can promote peaceful coexistence through:
- Fair school rules.
- Anti-bullying programmes.
- Student representation.
- Guidance and counselling.
- Debate and discussion.
- Inclusive sporting activities.
- Respectful disciplinary procedures.
- Peace clubs and community projects.

Schools should provide safe complaint procedures. Students should be able to report harassment or unfair treatment without being intimidated.

Teachers and administrators should handle disputes consistently and avoid favouritism.`,

      `16. THE ROLE OF THE MEDIA

The media influences how people understand events and public issues.

Responsible media reporting can promote peace by providing verified information, presenting different perspectives fairly and discouraging incitement.

Irresponsible reporting can increase tension through:
- False information.
- Sensational headlines.
- Unverified allegations.
- Dehumanising descriptions.
- Deliberate manipulation of images or videos.

Media users also have responsibilities. Before sharing a report, individuals should examine its source, date, context and supporting evidence.`,

      `17. SOCIAL MEDIA AND PEACE

Social media provides opportunities for education, dialogue and community organisation. It can also spread rumours and harmful messages rapidly.

Responsible social media behaviour includes:
- Checking information before sharing.
- Avoiding threats and harassment.
- Respecting privacy.
- Reporting harmful content through appropriate channels.
- Correcting mistakes.
- Avoiding inflammatory language.
- Not treating an unverified post as established fact.

Digital peace education is increasingly important because online disputes can affect relationships and safety in physical communities.`,

      `18. COMMUNITY PARTICIPATION

Community participation means involving people affected by decisions in identifying problems and developing solutions.

Participation may include town hall meetings, community committees, youth associations, women's groups and traditional institutions.

Inclusive participation is important because different groups may experience the same problem differently.

For example, a decision about a new market may affect traders, transport workers, residents, farmers and local businesses.

A fair process should identify stakeholders and provide reasonable opportunities for them to contribute.`,

      `19. BUILDING A CULTURE OF PEACE

A culture of peace consists of values, attitudes and behaviours that reject violence and encourage dialogue, respect and cooperation.

It can be promoted through:
- Peace education.
- Equal opportunities.
- Respect for human rights.
- Fair leadership.
- Community dialogue.
- Responsible media.
- Youth engagement.
- Gender inclusion.
- Justice and accountability.

A culture of peace is not created by slogans alone. It requires consistent actions and institutions that treat people fairly.`,

      `20. SUMMARY AND REVISION

Effective communication helps prevent misunderstandings and promotes cooperation. Active listening, empathy, tolerance and dialogue are important tools for managing differences.

Early warning signs should be investigated responsibly. Communities should respond through dialogue, fair procedures and appropriate protection.

Families, schools, government, media organisations, community leaders and individual citizens all have roles in building peace.

REVISION QUESTIONS

1. Define communication.
2. Explain five barriers to effective communication.
3. What is active listening?
4. Distinguish between prejudice and discrimination.
5. Explain the importance of dialogue.
6. Identify six early warning signs of conflict.
7. Discuss the role of social media in peacebuilding.
8. Explain five responsibilities of a responsible citizen.

KEY TERMS

Communication, active listening, empathy, tolerance, prejudice, stereotyping, discrimination, dialogue, early warning, citizenship and peaceful coexistence.`
    ]
  ),

  // =====================================================
  // GST 211 — PREMIUM MATERIAL 1
  // =====================================================
  makeMaterial(
    "gst211-03",
    "GST 211",
    "Conflict Analysis, Theories and Management Strategies",
    "An extended study of conflict theories, stakeholder analysis, conflict dynamics, escalation and management approaches.",
    "Premium",
    [
      `GST 211 PREMIUM MATERIAL

CONFLICT ANALYSIS, THEORIES AND MANAGEMENT STRATEGIES

INTRODUCTION

Effective conflict resolution begins with an accurate understanding of the conflict. A disagreement may appear to concern one issue while deeper causes involve historical injustice, unequal access to resources, identity, political exclusion or mistrust.

Conflict analysis is the systematic examination of the parties, issues, causes, relationships, events and conditions associated with a conflict.

The purpose is not simply to identify who is right or wrong. It is to understand how the conflict developed, why it continues, what makes it worse and what opportunities exist for peaceful change.

LEARNING OUTCOMES

By the end of this material, students should be able to:
1. Explain major approaches to understanding conflict.
2. Analyse conflict actors and stakeholders.
3. Distinguish root causes from immediate triggers.
4. Explain conflict escalation and de-escalation.
5. Apply conflict analysis tools.
6. Compare conflict-handling strategies.
7. Develop practical conflict-management plans.`,

      `1. THE NATURE OF CONFLICT ANALYSIS

Conflict analysis is a structured process used to understand the nature and dynamics of a disagreement.

It examines:
- The parties involved.
- Their interests and needs.
- Their positions and demands.
- The history of the dispute.
- The distribution of power.
- The resources involved.
- The institutions responsible for managing the issue.
- The factors that encourage or discourage violence.

Analysis should be evidence-based. Researchers should distinguish verified information from rumours, assumptions and political claims.

A good analysis also recognises that different parties may describe the same event differently. Their accounts should be examined critically and fairly.`,

      `2. POSITIONS, INTERESTS AND NEEDS

A position is the demand or outcome a party publicly states that it wants.

An interest is the concern or reason behind that position.

A need is a fundamental requirement that may be important to the party's security, dignity, identity or well-being.

Example:

Two communities disagree over access to a river.

Position of Community A: It wants exclusive control of the river.

Position of Community B: It demands unrestricted access.

Possible interests: Each community needs water for farming, household use and livestock.

Underlying needs: Security, livelihood and fair treatment.

When negotiators examine interests and needs, they may discover options that are not visible from the original positions. A shared water-management arrangement may address both communities' needs more effectively than an attempt to give one side complete control.`,

      `3. ROOT CAUSES, PROXIMATE CAUSES AND TRIGGERS

Conflict causes can be examined at different levels.

Root causes are deeper conditions that make conflict more likely over time. Examples include persistent inequality, political exclusion, discrimination and weak institutions.

Proximate causes are conditions that bring tensions closer to confrontation. Examples include increasing competition over land, breakdown of dialogue or inflammatory political mobilisation.

Triggers are specific events that may immediately set off confrontation. Examples may include a disputed decision, an inflammatory announcement or a violent incident.

These categories are related but not identical.

A trigger may explain why a confrontation happened at a particular moment, but it may not explain why the parties were already deeply divided.

Effective prevention must therefore address both immediate incidents and the conditions that allow conflict to persist.`,

      `4. CONFLICT ACTORS AND STAKEHOLDERS

Actors are individuals or organisations directly involved in a conflict.

Stakeholders are people or groups who are affected by the conflict or have an interest in its outcome.

They may include:
- Community residents.
- Government agencies.
- Traditional leaders.
- Religious institutions.
- Youth organisations.
- Women's associations.
- Business owners.
- Security institutions.
- Civil society organisations.
- Humanitarian agencies.
- Professional associations.

Some actors may encourage confrontation, while others may support peace.

Analysis should avoid assuming that every member of a community holds the same opinion. Communities are internally diverse, and individuals may have different interests, levels of influence and attitudes towards violence.`,

      `5. POWER AND INFLUENCE IN CONFLICT

Power refers to the ability of an actor to influence decisions, control resources or shape events.

Power may be:
- Political.
- Economic.
- Military or security-related.
- Social.
- Cultural.
- Institutional.
- Informational.

An actor with formal authority may not necessarily have the greatest influence over a community. Informal leaders, respected professionals, religious figures or local associations may also shape public opinion.

Conflict analysis should identify who makes decisions, who controls resources, who communicates with the parties and whose voices are excluded.

A peaceful process is more credible when it includes affected groups and does not allow powerful actors to dominate every decision.`,

      `6. CONFLICT MAPPING

Conflict mapping is a visual or written method of showing the relationships among actors in a conflict.

A map may identify:
- Parties in direct disagreement.
- Alliances.
- Sources of tension.
- Neutral or supportive actors.
- Institutions.
- Communication links.
- Areas where cooperation may be possible.

For example, a disagreement between two communities over land may involve farmers, traditional authorities, local government, land agencies, traders and youth associations.

A conflict map helps planners see that the dispute is not necessarily limited to the two most visible parties.

The map should be updated as relationships and circumstances change.`,

      `7. THE CONFLICT TREE

The conflict tree is a tool for examining causes, the central problem and consequences.

The roots represent underlying causes.

The trunk represents the central conflict problem.

The branches represent consequences.

Example: A community dispute over access to water.

Roots:
- Unclear allocation rules.
- Population growth.
- Weak local institutions.
- Poor communication.
- Unequal access.

Trunk:
- Disagreement over water use.

Branches:
- Threats.
- Loss of trust.
- Reduced agricultural production.
- Community tension.

The conflict tree helps distinguish between treating symptoms and addressing underlying causes. If a response only addresses the visible argument, the same dispute may return.`,

      `8. CONFLICT ESCALATION

Conflict escalation occurs when disagreement becomes more intense, hostile or difficult to manage.

Possible signs include:
- Increased accusations.
- Refusal to communicate.
- Public humiliation.
- Threats.
- Formation of hostile alliances.
- Retaliatory behaviour.
- Destruction of property.
- Physical violence.

Escalation may be encouraged by fear, misinformation, competition, leadership failures and repeated negative experiences.

Escalation is not always inevitable. Early intervention, impartial information, trusted communication channels and fair dispute procedures may prevent further deterioration.

A response should be appropriate to the level of risk and should prioritise the safety and rights of affected people.`,

      `9. CONFLICT DE-ESCALATION

De-escalation refers to actions that reduce hostility and prevent a dispute from becoming more dangerous.

Possible measures include:
- Suspending threatening public statements.
- Creating safe communication channels.
- Arranging neutral meetings.
- Establishing temporary agreements.
- Separating immediate safety concerns from long-term negotiations.
- Correcting false information.
- Providing impartial monitoring.
- Protecting vulnerable individuals.

De-escalation does not mean ignoring injustice or forcing affected parties to remain silent. It creates conditions in which difficult issues can be addressed without further harm.`,

      `10. STRUCTURAL AND DIRECT VIOLENCE

Direct violence involves identifiable acts that cause physical or psychological harm. Examples include assault, threats and physical attacks.

Structural violence refers to harm associated with social, political or economic arrangements that systematically prevent people from meeting basic needs or enjoying equal opportunities.

For example, persistent exclusion from education, healthcare or justice may create serious social harm even where no physical attack is taking place.

Both forms matter when building lasting peace.

Stopping direct violence is essential, but long-term stability may require reforms that address discrimination, exclusion and unequal access to public services.`,

      `11. CULTURAL VIOLENCE

Cultural violence refers to cultural beliefs, narratives or practices that are used to justify or normalise direct or structural violence.

Examples may include messages that portray an entire community as inferior, dangerous or undeserving of rights.

Such beliefs can make discrimination appear acceptable and may reduce public sympathy for victims.

Peace education, responsible leadership, inclusive media and critical examination of harmful stereotypes can help challenge these attitudes.

It is important to distinguish between criticising a harmful practice and unfairly blaming an entire culture or identity group.`,

      `12. REALIST APPROACHES TO CONFLICT

Realist approaches emphasise power, competition, security and the pursuit of interests.

In international relations, realist thinkers often examine how states seek to protect themselves in an environment where no single world government has complete authority over all states.

From this perspective, competition may arise because states fear threats to their security or influence.

Realist analysis can help explain strategic rivalry, military competition and mistrust.

However, it does not explain every conflict. Cooperation, shared institutions, economic relationships, domestic politics and social identity may also influence behaviour.`,

      `13. HUMAN NEEDS APPROACH

Human needs approaches argue that some conflicts are rooted in the denial or frustration of fundamental human needs.

These may include security, identity, recognition, participation, dignity and a sense of belonging.

When people believe that their basic needs are threatened, they may resist arrangements that appear to deny those needs.

For example, a group excluded from political participation may continue to oppose an agreement that offers economic benefits but does not address representation.

This approach encourages conflict resolution processes to identify underlying needs rather than focus only on bargaining over material rewards.

Solutions should consider security, dignity, recognition and meaningful participation.`,

      `14. SOCIAL IDENTITY AND GROUP RELATIONS

Social identity refers to the part of an individual's self-understanding associated with membership of social groups.

People may identify with communities based on language, religion, ethnicity, nationality, profession, gender, education or shared interests.

Group identity can provide belonging and cooperation. However, conflict may arise when groups are encouraged to view one another as threats or competitors.

Leaders and institutions can reduce harmful divisions by promoting equal citizenship, cross-community cooperation and fair representation.

Individuals should not be judged solely by group membership. Responsible conflict analysis recognises differences within groups and avoids stereotypes.`,

      `15. CONFLICT-HANDLING STYLES

Different situations require different responses.

Avoiding: A person withdraws from the disagreement. This may be useful when emotions are high or the issue is minor, but it may allow serious problems to remain unresolved.

Accommodating: A person gives priority to the other party's concerns. This may preserve a relationship, but repeated one-sided concessions can create resentment.

Competing: A person strongly pursues a preferred outcome. It may be necessary in urgent safety situations, but excessive use can damage relationships.

Compromising: Each party makes concessions to reach an acceptable settlement. It can be practical when time is limited.

Collaborating: Parties work together to identify a solution that addresses important interests on both sides. It may produce durable outcomes but often requires time and trust.`,

      `16. SELECTING AN APPROPRIATE MANAGEMENT STRATEGY

No single conflict-handling style is appropriate for every situation.

The choice depends on:
- The seriousness of the issue.
- Immediate safety risks.
- The importance of the relationship.
- The power balance.
- Available time.
- Applicable law.
- The willingness of the parties.
- The possibility of future cooperation.

For example, collaboration may be suitable for a long-term community resource dispute. Immediate separation and safety measures may be necessary during a violent confrontation.

A good practitioner considers the context instead of automatically applying one preferred method.`,

      `17. CONFLICT-SENSITIVE PLANNING

Conflict-sensitive planning means understanding how an intervention may affect existing relationships and tensions.

A development programme may unintentionally increase conflict if it gives benefits to one group while excluding another without a fair explanation.

Conflict-sensitive planners should:
- Understand the local context.
- Identify affected groups.
- Assess possible risks.
- Examine how resources are distributed.
- Consult diverse stakeholders.
- Monitor unintended effects.
- Adjust activities when necessary.

The Do No Harm principle is associated with examining how assistance and interventions interact with local conflict dynamics.

A well-intentioned project can still cause harm if it ignores the local environment.`,

      `18. GENDER AND CONFLICT ANALYSIS

Gender influences how people experience conflict, access resources and participate in decision-making.

Women, men, girls and boys may face different risks and responsibilities during conflict.

Women may play important roles in community mediation, family survival, early warning and peacebuilding, yet may be excluded from formal negotiations.

Gender-sensitive analysis should:
- Consult diverse groups.
- Examine different safety risks.
- Include women in decision-making.
- Protect participants from retaliation.
- Consider access to resources.
- Avoid treating women as a single uniform group.

Meaningful participation strengthens the quality and legitimacy of peace processes.`,

      `19. DESIGNING A CONFLICT-MANAGEMENT PLAN

A practical conflict-management plan should include:

1. Problem definition.
2. Identification of parties and stakeholders.
3. Assessment of causes and triggers.
4. Safety and protection considerations.
5. Identification of shared interests.
6. Selection of a suitable management method.
7. Clear responsibilities.
8. Communication arrangements.
9. Monitoring procedures.
10. Review and adjustment.

Example:

A university department experiences conflict between two student associations over access to a common hall.

A plan could involve confirming the timetable, consulting both associations, establishing fair booking procedures, appointing a neutral administrator and creating a complaint process.

The plan should be transparent and consistently applied.`,

      `20. MONITORING AND EVALUATING CONFLICT MANAGEMENT

Monitoring involves regularly examining whether planned actions are being carried out.

Evaluation considers whether the actions are achieving their intended results.

Possible indicators include:
- Reduction in repeated complaints.
- Improved participation in meetings.
- Increased trust in dispute procedures.
- Compliance with agreements.
- Reduced incidents of intimidation.
- Fairer access to shared resources.
- Improved communication.

Indicators should be selected carefully. A decline in reported incidents does not automatically prove that a conflict has ended; people may simply be afraid to report problems.

Feedback from different stakeholders is therefore important.`,

      `21. PRACTICAL CASE STUDY

CASE: DISAGREEMENT OVER A COMMUNITY MARKET

Two groups of traders disagree over the allocation of stalls in a newly renovated market.

Group A believes that long-standing traders should receive priority. Group B argues that every qualified trader should have an equal opportunity.

The disagreement becomes public, and traders begin accusing the market committee of favouritism.

ANALYSIS

Actors: Traders, market committee, local government, customers and community leaders.

Positions: Priority for existing traders versus equal access for all qualified traders.

Interests: Livelihood security, fairness, transparency and access to business opportunities.

Possible root causes: Unclear allocation rules, weak consultation and mistrust.

Possible triggers: Publication of an allocation list perceived as unfair.

POSSIBLE RESPONSE

- Suspend disputed allocations temporarily where legally appropriate.
- Publish clear eligibility criteria.
- Consult affected traders.
- Establish an impartial review process.
- Document decisions.
- Provide an appeal mechanism.
- Monitor implementation.

The case demonstrates why transparent procedures and participation are important for preventing conflict.`,

      `22. COMMON ERRORS IN CONFLICT ANALYSIS

Common mistakes include:

Blaming only one party without examining the evidence.

Treating rumours as established facts.

Ignoring historical grievances.

Assuming every member of a group shares the same interests.

Confusing a trigger with a root cause.

Ignoring vulnerable or less powerful stakeholders.

Selecting a solution before understanding the problem.

Failing to monitor whether an agreement is working.

Conflict analysis should remain open to new evidence and should be revised when circumstances change.`,

      `23. SUMMARY

Conflict analysis helps identify the parties, causes, interests, relationships and conditions that influence a dispute.

Root causes are deeper conditions, proximate causes bring tensions closer to confrontation, and triggers are specific events that may initiate an incident.

Tools such as conflict mapping and the conflict tree help organise information.

Conflict can escalate or de-escalate depending on the behaviour of parties and the quality of interventions.

Management strategies include avoiding, accommodating, competing, compromising and collaborating.

Conflict-sensitive planning considers how interventions may affect relationships and the distribution of resources.

REVISION QUESTIONS

1. Define conflict analysis.
2. Distinguish between positions, interests and needs.
3. Explain root causes, proximate causes and triggers.
4. Discuss the conflict tree.
5. Explain five conflict-handling styles.
6. Distinguish between direct and structural violence.
7. Discuss the human needs approach.
8. Explain the importance of gender-sensitive conflict analysis.
9. Develop a conflict-management plan for a school dispute.

GLOSSARY

Actor, stakeholder, position, interest, need, root cause, trigger, conflict mapping, escalation, de-escalation, structural violence, cultural violence, conflict sensitivity and evaluation.`
    ]
  ),

  // =====================================================
  // GST 211 — PREMIUM MATERIAL 2
  // =====================================================
  makeMaterial(
    "gst211-04",
    "GST 211",
    "Negotiation, Mediation, Arbitration and Peaceful Dispute Settlement",
    "A detailed guide to negotiation processes, mediation, conciliation, arbitration, agreements and practical dispute settlement.",
    "Premium",
    [
      `GST 211 PREMIUM MATERIAL

NEGOTIATION, MEDIATION, ARBITRATION AND PEACEFUL DISPUTE SETTLEMENT

INTRODUCTION

Peaceful dispute settlement involves procedures through which parties address disagreements without resorting to violence.

Negotiation, mediation, conciliation and arbitration are important methods used in communities, workplaces, businesses, political processes and international relations.

The choice of method depends on the nature of the dispute, the parties' relationship, the level of trust, applicable law and whether the parties are willing to participate.

LEARNING OUTCOMES

Students should be able to:
1. Define negotiation and explain its stages.
2. Distinguish positions from interests.
3. Explain the role of mediators.
4. Compare mediation, conciliation and arbitration.
5. Explain the importance of preparation.
6. Identify characteristics of effective agreements.
7. Apply dispute-settlement methods to practical situations.`,

      `1. MEANING OF NEGOTIATION

Negotiation is a communication process through which two or more parties discuss their differences and attempt to reach an agreement.

Negotiation may occur between individuals, organisations, communities, political parties, governments or countries.

It is commonly used in:
- Employment discussions.
- Business transactions.
- Community resource disputes.
- Family disagreements.
- Labour relations.
- Political agreements.
- International diplomacy.

Negotiation can be formal or informal. It may take place through meetings, written communication or representatives.

A successful negotiation does not always mean that every party receives everything it originally demanded. It means that the parties reach an outcome they consider acceptable under the circumstances.`,

      `2. PRINCIPLES OF EFFECTIVE NEGOTIATION

Effective negotiation benefits from several principles.

Preparation: Parties should understand the issues and their own priorities.

Honesty: Information should not be deliberately misrepresented.

Respect: Participants should avoid insults and threats.

Listening: Parties should understand each other's concerns.

Clarity: Proposals should be specific and understandable.

Flexibility: Participants should be willing to consider alternative solutions.

Fairness: The process should not depend on intimidation or deception.

Commitment: Parties should take responsibility for implementing agreements.

These principles improve the likelihood of constructive outcomes.`,

      `3. POSITIONS AND INTERESTS IN NEGOTIATION

A position is what a party says it wants.

An interest is the reason behind that demand.

Consider a workplace dispute. An employee demands a salary increase of a particular amount. The employer says that the amount is not affordable.

The employee's interests may include meeting living costs, recognition and financial security. The employer's interests may include business sustainability and predictable expenditure.

Exploring interests may reveal alternatives such as phased increases, transport support, performance-related benefits or a revised salary structure.

Negotiation becomes more productive when parties discuss the problem behind their demands rather than repeating opposing positions.`,

      `4. PREPARATION BEFORE NEGOTIATION

Preparation is one of the most important stages of negotiation.

A negotiator should:
- Define the problem.
- Identify the parties.
- Understand the relevant facts.
- Separate assumptions from evidence.
- Identify personal priorities.
- Consider the other party's interests.
- Determine acceptable outcomes.
- Consider possible alternatives.
- Identify legal or institutional requirements.
- Plan questions and proposals.

Poor preparation may cause negotiators to accept an unfavourable agreement or overlook important issues.

Preparation also helps participants remain calm when discussions become difficult.`,

      `5. BATNA: BEST ALTERNATIVE TO A NEGOTIATED AGREEMENT

BATNA means Best Alternative to a Negotiated Agreement.

It refers to the best realistic course of action available to a party if negotiation does not produce an acceptable agreement.

For example, a supplier negotiating a contract may have another customer willing to purchase the same goods.

Understanding the BATNA helps the supplier evaluate whether the proposed contract is better than the available alternative.

A BATNA should be realistic, lawful and based on reliable information.

It is not simply a threat. It is an assessment of what a party can reasonably do if agreement is not reached.

Knowing one's BATNA can prevent accepting an agreement that is worse than the available alternative.`,

      `6. ZOPA: ZONE OF POSSIBLE AGREEMENT

ZOPA means Zone of Possible Agreement.

It refers to the range within which parties' acceptable outcomes overlap.

For example, a seller may be willing to accept an amount no lower than ₦80,000, while a buyer is willing to pay up to ₦100,000.

The possible agreement range is between ₦80,000 and ₦100,000, assuming all other conditions are acceptable.

If the parties' acceptable ranges do not overlap, agreement may be difficult unless they identify additional benefits or change their expectations.

ZOPA is a useful negotiation concept because it encourages parties to examine realistic options rather than rely only on opening demands.`,

      `7. STAGES OF NEGOTIATION

Negotiation commonly involves the following stages:

Stage 1: Preparation. Parties identify issues, interests and alternatives.

Stage 2: Opening. Participants establish the purpose, rules and agenda.

Stage 3: Exploration. Parties explain their concerns and ask questions.

Stage 4: Bargaining. Participants exchange proposals and consider alternatives.

Stage 5: Agreement. The parties record the terms they accept.

Stage 6: Implementation. Each party carries out its responsibilities.

Stage 7: Review. The parties assess whether the agreement is working.

Not every negotiation follows a rigid sequence. Some discussions may return to earlier stages when new information emerges.`,

      `8. DISTRIBUTIVE NEGOTIATION

Distributive negotiation is commonly associated with dividing a limited resource.

Each party may attempt to secure a larger share of the available benefit.

For example, two departments may negotiate how to divide a fixed annual budget.

Distributive negotiation may involve firm bargaining over price, quantity or allocation.

However, excessive competition can damage relationships and reduce the possibility of future cooperation.

Negotiators should understand when a dispute is genuinely about dividing a fixed resource and when opportunities exist to create additional value.`,

      `9. INTEGRATIVE NEGOTIATION

Integrative negotiation seeks solutions that address the important interests of all parties.

Rather than treating every issue as a fixed competition, participants explore options that may create mutual benefits.

For example, two departments competing for limited office space may discover that one needs quiet working areas while the other requires access to meeting rooms.

A redesigned schedule or shared arrangement may satisfy both departments better than a simple division of rooms.

Integrative negotiation depends on information-sharing, creativity, trust and careful identification of interests.

It is particularly useful where parties expect to maintain a continuing relationship.`,

      `10. MEANING OF MEDIATION

Mediation is a voluntary or otherwise appropriately authorised dispute-resolution process in which a neutral third party assists disputing parties to communicate and explore an agreement.

The mediator does not ordinarily impose a decision.

The parties retain responsibility for deciding whether to accept a proposed settlement.

Mediation is used in community disputes, workplace disagreements, family matters, commercial conflicts and other settings where it is suitable and safe.

A mediator helps organise communication, identify issues, reduce misunderstanding and explore possible solutions.

The mediator should remain impartial and avoid favouring one party.`,

      `11. QUALITIES OF AN EFFECTIVE MEDIATOR

An effective mediator should demonstrate:

Impartiality: Avoiding unfair preference for either party.

Patience: Allowing parties sufficient time to explain their concerns.

Listening skills: Understanding both spoken and unspoken concerns.

Communication skills: Explaining issues clearly.

Confidentiality: Protecting information according to applicable rules and agreements.

Integrity: Acting honestly.

Cultural awareness: Understanding relevant social and cultural contexts.

Problem-solving ability: Helping parties explore realistic options.

A mediator should also recognise situations in which mediation is unsuitable, including circumstances involving serious safety risks, coercion or a lack of meaningful consent.`,

      `12. STAGES OF MEDIATION

Preparation: The mediator understands the dispute and contacts the parties.

Opening: The mediator explains the process, ground rules and role.

Statements: Each party describes the dispute from its perspective.

Issue identification: The mediator identifies the main issues requiring attention.

Exploration: Parties discuss interests, concerns and possible options.

Negotiation: Participants consider proposals and alternatives.

Agreement: If a settlement is reached, its terms are recorded.

Follow-up: The parties review implementation where appropriate.

Mediation may not always produce an agreement. Even when it does not, it can sometimes improve understanding and clarify the remaining issues.`,

      `13. MEDIATION TECHNIQUES

Reframing: Restating hostile language in neutral terms.

Summarising: Repeating the main points to confirm understanding.

Questioning: Asking open questions to identify concerns.

Reality testing: Helping parties consider whether proposals are practical.

Option generation: Encouraging participants to develop several possible solutions.

Separate meetings: Meeting parties individually where appropriate and agreed.

Ground rules: Establishing respectful communication procedures.

These techniques help maintain a constructive process. They should not be used to manipulate participants or pressure them into accepting an outcome.`,

      `14. CONCILIATION

Conciliation is a process in which a neutral third party assists disputing parties to improve communication and reach an acceptable settlement.

Depending on the system and context, a conciliator may play a more active role in suggesting possible settlement options than a mediator.

The exact distinction between mediation and conciliation varies across legal systems and professional practice.

Both methods generally aim to support peaceful settlement rather than impose a binding decision.

The conciliator should explain the process clearly and respect applicable legal requirements.`,

      `15. ARBITRATION

Arbitration is a dispute-resolution process in which the parties submit their dispute to an impartial decision-maker known as an arbitrator.

The arbitrator considers the evidence and arguments and issues a decision, commonly called an award.

Depending on the applicable law and agreement, an arbitral award may be binding.

Arbitration is used in some commercial, construction, labour and international disputes.

It may offer a more specialised or private process than ordinary court proceedings, although the advantages and limitations depend on the circumstances and legal framework.

Arbitration is different from mediation because the arbitrator decides the dispute rather than merely assisting the parties to reach their own agreement.`,

      `16. DIFFERENCES BETWEEN NEGOTIATION, MEDIATION AND ARBITRATION

Negotiation:
- The parties communicate directly or through representatives.
- No neutral decision-maker is necessarily required.
- Parties control whether to accept an agreement.
- It can be informal or formal.

Mediation:
- A neutral third party facilitates communication.
- The mediator does not ordinarily impose the outcome.
- Parties retain control over settlement.
- It encourages collaborative problem-solving.

Arbitration:
- A neutral arbitrator hears the dispute.
- The arbitrator determines the outcome.
- The decision may be binding under applicable law.
- The process is more decision-oriented.

The choice should reflect the dispute, the parties' agreement, legal requirements and safety considerations.`,

      `17. ADJUDICATION AND COURT-BASED SETTLEMENT

Adjudication is the formal determination of a dispute by an authorised decision-maker.

In court-based adjudication, a judge applies the relevant law to the facts and arguments presented.

Courts provide formal procedures for resolving disputes, protecting rights and enforcing legal obligations.

Advantages may include:
- Established legal procedures.
- Formal remedies.
- Authoritative decisions.
- Opportunities for legal representation.
- Enforcement mechanisms.

Possible limitations include cost, delay, complexity and the impact of adversarial proceedings on relationships.

Court proceedings remain important where legal rights, urgent protection or authoritative remedies must be determined.`,

      `18. WRITING EFFECTIVE AGREEMENTS

A dispute settlement agreement should be clear and practical.

It should identify:
- The parties.
- The issues addressed.
- The specific commitments.
- Who is responsible for each action.
- Relevant deadlines.
- Required resources.
- Monitoring arrangements.
- Procedures for handling disagreements about implementation.

Ambiguous terms may create fresh disputes.

For example, an agreement stating that a party will "provide support soon" is unclear. A stronger agreement specifies the support, responsible person and agreed date.

Agreements should also comply with applicable law and should not require participants to surrender rights unlawfully.`,

      `19. IMPLEMENTATION AND COMPLIANCE

An agreement is valuable only when its commitments are carried out.

Implementation requires:
- Clear responsibilities.
- Adequate resources.
- Communication.
- Monitoring.
- Accountability.
- Fair procedures for addressing non-compliance.

Parties should identify possible obstacles before signing.

For example, an agreement to repair a community road should identify the responsible agency, funding arrangement, work schedule and reporting process.

Follow-up meetings can help identify difficulties before they become new sources of conflict.`,

      `20. ETHICAL ISSUES IN DISPUTE SETTLEMENT

Ethical dispute settlement requires fairness, honesty and respect for participants.

Important issues include:

Voluntary participation: Parties should understand whether participation is voluntary or legally required.

Informed consent: Participants should understand the process and implications.

Impartiality: Neutral third parties should avoid unfair preference.

Confidentiality: Information should be handled according to agreed rules and legal obligations.

Safety: No party should be exposed to unacceptable risks.

Power imbalance: Practitioners should recognise intimidation and unequal bargaining power.

Accountability: Agreements and procedures should comply with applicable law.

Ethics protect the credibility of the dispute-resolution process.`,

      `21. WHEN MEDIATION MAY BE UNSUITABLE

Mediation is not appropriate for every dispute.

It may be unsuitable or require special safeguards where:
- A participant is being threatened or coerced.
- There is a serious and immediate safety risk.
- One party cannot participate freely.
- There is a severe power imbalance that cannot be managed.
- A legal determination is required.
- Urgent protective measures are necessary.
- The dispute involves matters that cannot lawfully be settled privately.

A practitioner should not treat mediation as a universal solution. The safety, rights and legal interests of affected people must come first.`,

      `22. INTERNATIONAL NEGOTIATION AND DIPLOMACY

States use negotiation to manage disagreements involving trade, borders, security, treaties, environmental issues and diplomatic relations.

International negotiation may involve:
- Bilateral discussions between two states.
- Multilateral negotiations involving several states.
- Regional organisations.
- International institutions.
- Special envoys.
- Technical experts.

Diplomacy provides channels through which states communicate, manage tensions and pursue agreements.

International agreements may require formal approval and implementation under the relevant domestic and international legal procedures.`,

      `23. PRACTICAL CASE STUDY

CASE: UNIVERSITY STUDENT ASSOCIATIONS

Two student associations want to use the same auditorium for major programmes on the same day.

Each association claims that its event is more important.

NEGOTIATION APPROACH

The parties identify their interests:
- Both need a suitable venue.
- Both have invited guests.
- Both need adequate preparation time.
- Both want fair treatment.

Possible solutions:
- Use different venues.
- Adjust programme times.
- Share the auditorium on different days.
- Arrange a fair booking policy for future events.

If direct discussions fail, a neutral student-affairs officer may mediate.

If an institutional policy determines venue allocation, the parties may use the appropriate formal review procedure.

The case demonstrates how different methods can be combined according to the circumstances.`,

      `24. SUMMARY AND REVISION

Negotiation allows parties to discuss their differences and seek agreement. Preparation, active listening, clear proposals and realistic alternatives are important.

Mediation involves a neutral person who facilitates communication without ordinarily imposing a decision.

Conciliation also assists settlement and may involve more active suggestions depending on the applicable system.

Arbitration involves an impartial decision-maker who determines the dispute. Adjudication is a formal determination by an authorised body.

Agreements should contain clear commitments, responsibilities, deadlines and monitoring arrangements.

REVISION QUESTIONS

1. Define negotiation.
2. Explain BATNA and ZOPA.
3. Discuss the stages of negotiation.
4. Distinguish between distributive and integrative negotiation.
5. Define mediation and explain the role of a mediator.
6. Compare mediation and arbitration.
7. Explain the stages of mediation.
8. Identify five ethical principles in dispute settlement.
9. Discuss circumstances in which mediation may be unsuitable.
10. Explain the importance of monitoring agreements.

GLOSSARY

Negotiation, BATNA, ZOPA, distributive negotiation, integrative negotiation, mediation, mediator, conciliation, arbitration, adjudication, award, settlement and implementation.`
    ]
  ),

  // =====================================================
  // GST 211 — PREMIUM MATERIAL 3
  // =====================================================
  makeMaterial(
    "gst211-05",
    "GST 211",
    "Peacebuilding, Human Rights, Reconciliation and Sustainable Peace",
    "An extended examination of peacebuilding, human rights, transitional justice, reconciliation, institutions and sustainable development.",
    "Premium",
    [
      `GST 211 PREMIUM MATERIAL

PEACEBUILDING, HUMAN RIGHTS, RECONCILIATION AND SUSTAINABLE PEACE

INTRODUCTION

Peacebuilding is a long-term process aimed at creating the social, political, economic and institutional conditions necessary for peaceful coexistence.

Ending direct violence is important, but lasting peace also requires justice, public trust, effective institutions, inclusive participation and opportunities for human development.

Societies recovering from conflict may face damaged infrastructure, displacement, trauma, mistrust, unemployment, weak institutions and unresolved grievances.

Peacebuilding seeks to address these challenges while preventing a return to violence.

LEARNING OUTCOMES

Students should be able to:
1. Define peacebuilding.
2. Explain the stages of peace processes.
3. Discuss the relationship between human rights and peace.
4. Explain transitional justice.
5. Discuss reconciliation and social reconstruction.
6. Identify the roles of international and regional organisations.
7. Explain the requirements for sustainable peace.`,

      `1. MEANING OF PEACEBUILDING

Peacebuilding refers to long-term efforts to establish conditions that reduce the likelihood of violence and support peaceful relationships.

It may involve:
- Strengthening public institutions.
- Promoting human rights.
- Supporting justice and accountability.
- Rebuilding infrastructure.
- Improving access to education.
- Creating employment opportunities.
- Encouraging reconciliation.
- Supporting inclusive political participation.
- Reforming security institutions.
- Promoting community dialogue.

Peacebuilding is not a single event. It is an ongoing process involving individuals, communities, government institutions and international partners.

Its success depends on local participation and attention to the causes of conflict.`,

      `2. PEACEMAKING, PEACEKEEPING AND PEACEBUILDING

These concepts are related but have different emphases.

Peacemaking involves diplomatic or political efforts to bring parties in conflict towards an agreement.

Peacekeeping generally refers to international or regional operations that help maintain or support peace, often through monitoring, protection or implementation of peace arrangements under an authorised mandate.

Peacebuilding addresses longer-term conditions that make peace sustainable.

For example, an agreement between two parties may be a peacemaking achievement. Monitoring a ceasefire may be part of peacekeeping. Reforming institutions and rebuilding trust may be part of peacebuilding.

The three approaches can support one another.`,

      `3. THE PEACE PROCESS

A peace process is a series of actions and negotiations intended to end or transform a conflict.

It may include:
1. Initial contact.
2. Confidence-building.
3. Dialogue.
4. Negotiation.
5. Agreement.
6. Implementation.
7. Monitoring.
8. Reconciliation.
9. Institutional reform.
10. Long-term peacebuilding.

Peace processes do not always move in a straight line. Negotiations may experience setbacks, and agreements may require revision.

A durable process should include affected communities and provide mechanisms for addressing new disagreements peacefully.`,

      `4. CEASEFIRES AND PEACE AGREEMENTS

A ceasefire is an arrangement to stop or suspend hostile actions.

It may be temporary or part of a broader peace process.

A peace agreement is a negotiated arrangement intended to address a conflict and establish commitments for future relations.

Agreements may address:
- Security arrangements.
- Political participation.
- Resource-sharing.
- Disarmament.
- Human rights.
- Displacement.
- Accountability.
- Institutional reform.
- Monitoring.
- Dispute-resolution procedures.

Agreements should be clear, realistic and supported by mechanisms for implementation.

A ceasefire alone does not necessarily resolve the underlying causes of conflict.`,

      `5. DISARMAMENT, DEMOBILISATION AND REINTEGRATION

Disarmament, Demobilisation and Reintegration is commonly abbreviated as DDR.

Disarmament involves the collection, control and responsible disposal or management of weapons associated with a conflict process.

Demobilisation involves the formal discharge or transition of members of armed groups from military structures.

Reintegration supports former combatants as they return to civilian life.

Reintegration may include:
- Education.
- Vocational training.
- Psychosocial support.
- Employment assistance.
- Community reconciliation.
- Family support.
- Civil documentation.

DDR programmes should be carefully designed to avoid unfairly excluding affected communities or creating incentives for violence.`,

      `6. SECURITY SECTOR REFORM

Security Sector Reform involves improving institutions responsible for public safety, security and justice.

Relevant institutions may include police, armed forces, intelligence services, border agencies and oversight bodies.

Reform may focus on:
- Professional conduct.
- Accountability.
- Human rights compliance.
- Transparency.
- Civilian oversight.
- Training.
- Institutional coordination.
- Public trust.

Security institutions are more effective when they protect people impartially and operate within the law.

Reform should also consider the experiences of communities that have previously experienced abuse or exclusion.`,

      `7. HUMAN RIGHTS AND PEACE

Human rights are basic rights and freedoms belonging to every person by virtue of being human.

They include civil, political, economic, social and cultural rights.

Examples include:
- Right to life.
- Freedom of expression.
- Freedom of association.
- Freedom of religion or belief.
- Right to education.
- Right to health.
- Right to fair hearing.
- Right to equality before the law.
- Protection from torture.
- Protection from discrimination.

Respect for human rights contributes to peace because it promotes dignity, fairness and trust.

Widespread violations can increase grievances, insecurity and resistance to public institutions.`,

      `8. CIVIL AND POLITICAL RIGHTS

Civil and political rights protect individual freedom and participation in public affairs.

They include:
- Right to life and personal security.
- Freedom of expression.
- Freedom of peaceful assembly.
- Freedom of association.
- Right to participate in public affairs.
- Right to a fair hearing.
- Freedom from arbitrary detention.
- Equality before the law.

These rights support peaceful political participation.

When people can express concerns, organise lawfully and seek justice, they have peaceful channels for addressing grievances.

Restrictions on rights should comply with applicable constitutional and international legal standards.`,

      `9. ECONOMIC, SOCIAL AND CULTURAL RIGHTS

Economic, social and cultural rights relate to the conditions necessary for a dignified life.

Examples include:
- Right to education.
- Right to health.
- Right to work.
- Right to an adequate standard of living.
- Right to participate in cultural life.
- Rights relating to food and housing.

Access to these rights can strengthen social stability.

For example, fair access to education and employment may improve opportunities for young people and reduce some sources of social frustration.

However, poverty alone does not automatically cause violence. Conflict dynamics are complex and should be analysed carefully.`,

      `10. RULE OF LAW

The rule of law means that public authority is exercised according to established laws and principles rather than arbitrary personal power.

Important features include:
- Equality before the law.
- Independent and effective courts.
- Accountability.
- Fair procedures.
- Accessible justice.
- Protection of fundamental rights.
- Legal certainty.

The rule of law supports peace by providing peaceful methods for resolving disputes and limiting abuses of authority.

When people believe that laws are applied unfairly, public confidence may decline.

Strengthening the rule of law requires effective institutions and equal protection for all.`,

      `11. DEMOCRACY AND PEACE

Democracy involves political participation and systems through which people can influence public decisions.

Democratic practices may include:
- Regular elections.
- Political competition.
- Freedom of expression.
- Independent institutions.
- Public accountability.
- Citizen participation.
- Protection of minority rights.

Democracy can provide peaceful channels for political disagreement.

However, elections alone do not guarantee peace. Electoral processes should be credible, inclusive and supported by effective dispute-resolution mechanisms.

Political leaders and citizens should reject intimidation and violence and respect lawful procedures.`,

      `12. TRANSITIONAL JUSTICE

Transitional justice refers to approaches used by societies to address serious human rights violations and abuses associated with periods of conflict or authoritarian rule.

It seeks to recognise victims, establish accountability, promote truth and support institutional reform.

Common mechanisms include:
- Criminal prosecutions.
- Truth-seeking commissions.
- Reparations.
- Institutional reforms.
- Memorialisation.
- Vetting procedures where legally appropriate.
- Community-based justice processes consistent with rights protections.

Transitional justice does not have one universal model. Each society must consider its history, legal system, victims' needs and available institutions.

It should avoid creating new injustices while responding to past harm.`,

      `13. TRUTH-SEEKING AND ACCOUNTABILITY

Truth-seeking processes aim to establish an accurate record of serious events and the experiences of affected people.

They may involve:
- Collecting testimonies.
- Reviewing records.
- Investigating allegations.
- Identifying patterns of abuse.
- Recognising victims.
- Publishing findings.
- Making recommendations.

Accountability means that individuals and institutions are answerable for their actions.

Truth and accountability can contribute to public trust, but they require fairness, evidence and protection for witnesses.

A truth-seeking process should not become a tool for revenge or collective blame.`,

      `14. REPARATIONS FOR VICTIMS

Reparations are measures intended to address harm suffered by victims of serious violations.

They may include:
- Compensation.
- Restitution.
- Rehabilitation.
- Public acknowledgement.
- Apologies.
- Restoration of rights.
- Memorials.
- Guarantees of non-repetition.

Reparations should recognise the dignity and experiences of victims.

They cannot always reverse the harm suffered, but they may provide recognition and practical support.

Programmes should be designed transparently and should avoid arbitrary exclusion of eligible victims.`,

      `15. RECONCILIATION

Reconciliation is a process through which individuals and groups work towards restoring relationships damaged by conflict.

It may involve:
- Acknowledgement of harm.
- Truth-telling.
- Apologies.
- Forgiveness where freely chosen.
- Restitution.
- Dialogue.
- Justice.
- Rebuilding trust.
- Cooperation.

Reconciliation does not mean forgetting history or forcing victims to forgive.

It should respect the rights and choices of affected people.

A lasting reconciliation process requires more than public ceremonies. It requires behaviour and institutions that reduce the possibility of repeated harm.`,

      `16. PSYCHOSOCIAL RECOVERY

Conflict may affect mental and emotional well-being.

Individuals may experience grief, fear, stress, loss, uncertainty and difficulty trusting others.

Psychosocial recovery refers to support that addresses the social and psychological effects of conflict.

Support may include:
- Community support networks.
- Appropriate counselling.
- Safe educational environments.
- Family reunification.
- Recreational activities.
- Social inclusion.
- Access to professional services.

Programmes should be respectful and culturally appropriate.

Not everyone affected by conflict will experience the same effects, and support should not assume that all individuals have identical needs.`,

      `17. REFUGEES AND INTERNALLY DISPLACED PERSONS

A refugee is a person who meets the applicable legal definition under international or regional refugee law and is outside their country of nationality or habitual residence and requires protection.

An internally displaced person has been forced to leave their home or place of habitual residence but remains within their own country.

Displacement may result from conflict, violence, human rights violations or disasters.

Displaced people may require:
- Safety.
- Shelter.
- Food and water.
- Healthcare.
- Education.
- Legal documentation.
- Family reunification.
- Livelihood support.
- Protection from exploitation.

Responses should respect dignity and applicable legal protections.`,

      `18. THE UNITED NATIONS AND PEACE

The United Nations is an international organisation established to promote international cooperation, peace and security, development and human rights.

Its work includes:
- Diplomatic engagement.
- Peacekeeping operations.
- Humanitarian coordination.
- Human rights monitoring.
- Development support.
- Mediation assistance.
- Security Council action within its mandate.

The UN system includes several bodies and specialised agencies with different responsibilities.

International peace efforts require cooperation among states and must operate within applicable international law and institutional mandates.`,

      `19. AFRICAN UNION AND REGIONAL PEACE EFFORTS

The African Union is a continental organisation that promotes cooperation, integration, peace and security among African states.

Its peace and security work includes conflict prevention, mediation, institutional cooperation and support for regional stability.

Regional organisations may also contribute to peace processes.

In West Africa, the Economic Community of West African States, commonly known as ECOWAS, has played roles in regional cooperation and peace and security initiatives.

Regional organisations can understand local political and social contexts, but their actions should respect applicable legal frameworks and the interests of affected populations.`,

      `20. CIVIL SOCIETY AND COMMUNITY PEACEBUILDING

Civil society organisations include groups operating outside direct government control that contribute to public life.

They may include:
- Community associations.
- Professional bodies.
- Human rights organisations.
- Women's organisations.
- Youth groups.
- Religious organisations.
- Development organisations.
- Peacebuilding networks.

Their contributions may include monitoring, public education, dialogue, advocacy, humanitarian support and community mediation.

Local organisations often have valuable knowledge of community relationships.

However, they should operate transparently and avoid favouring one group unfairly.`,

      `21. WOMEN AND PEACEBUILDING

Women contribute to peacebuilding in families, communities, civil society and formal institutions.

Their roles may include:
- Community mediation.
- Early warning.
- Humanitarian support.
- Advocacy.
- Reconciliation.
- Local governance.
- Economic recovery.
- Peace education.

Women should have meaningful opportunities to participate in decisions that affect them.

Participation should be diverse and should not assume that all women share the same experiences or interests.

Inclusive peace processes are more likely to identify different needs and develop practical solutions.`,

      `22. YOUTH AND PEACEBUILDING

Young people are important contributors to community stability and development.

They can support peace through:
- Volunteer activities.
- Community dialogue.
- Peace education.
- Entrepreneurship.
- Sports.
- Digital awareness campaigns.
- Environmental projects.
- Civic participation.

Youth inclusion should go beyond inviting young people to attend meetings. It should provide genuine opportunities to influence decisions.

Young people should also have access to education, employment and safe spaces for participation.

Constructive youth engagement strengthens community ownership of peace initiatives.`,

      `23. EDUCATION AND LONG-TERM PEACE

Education can help build the knowledge, values and skills necessary for peaceful coexistence.

Peace education may cover:
- Human rights.
- Conflict analysis.
- Communication.
- Tolerance.
- Mediation.
- Civic responsibility.
- Cultural understanding.
- Non-violent problem-solving.

Schools can also promote peace through fair disciplinary procedures and inclusive activities.

Education systems should avoid teaching stereotypes or encouraging hostility towards other groups.

Learning materials should promote critical thinking and respect for human dignity.`,

      `24. ECONOMIC RECOVERY AND SUSTAINABLE PEACE

Conflict often damages livelihoods, markets, public infrastructure and investment.

Economic recovery may involve:
- Rebuilding roads and public facilities.
- Supporting small businesses.
- Restoring agricultural activities.
- Providing vocational training.
- Expanding access to financial services.
- Creating fair employment opportunities.
- Supporting displaced households.
- Improving public services.

Economic programmes should be conflict-sensitive.

If benefits are distributed unfairly, recovery programmes may create new grievances.

Community consultation and transparent eligibility rules can improve trust and participation.`,

      `25. ENVIRONMENTAL PEACEBUILDING

Environmental peacebuilding examines how natural resources, environmental management and cooperation affect peace and conflict.

Disputes may arise over land, forests, minerals, water and grazing areas.

Cooperation in managing shared resources can create opportunities for peaceful relationships.

Examples include:
- Joint water committees.
- Community conservation programmes.
- Fair land-use planning.
- Shared environmental monitoring.
- Sustainable farming.
- Transparent resource management.

Environmental problems should not automatically be blamed on one group. Effective responses require evidence, cooperation and fair institutions.`,

      `26. SUSTAINABLE PEACE

Sustainable peace refers to a condition in which peaceful relationships and institutions can continue over time.

It requires:
- Effective governance.
- Justice.
- Human rights protection.
- Inclusive participation.
- Economic opportunities.
- Social trust.
- Responsible security institutions.
- Conflict-prevention systems.
- Access to essential services.
- Accountability.

A society may experience a temporary reduction in violence without achieving sustainable peace.

Sustainability requires addressing the causes of conflict and developing institutions that can manage future disagreements peacefully.`,

      `27. CHALLENGES TO PEACEBUILDING

Peacebuilding may face several challenges:

Lack of political commitment.

Corruption.

Weak institutions.

Unresolved grievances.

Inadequate funding.

Mistrust among parties.

Exclusion of affected groups.

Poor coordination.

Insecurity.

Misinformation.

Unfair distribution of development benefits.

Short-term project planning.

These challenges require realistic planning, transparent leadership and regular review.

Peacebuilding programmes should not assume that a signed agreement automatically creates trust or solves every problem.`,

      `28. MEASURING PEACEBUILDING SUCCESS

Peacebuilding should be assessed using appropriate indicators.

Possible indicators include:
- Public confidence in institutions.
- Access to justice.
- Participation in local decision-making.
- Compliance with peace agreements.
- Reduction in repeated disputes.
- Access to education and healthcare.
- Improved community relationships.
- Fairer access to resources.
- Effective protection of rights.
- Sustainable livelihood opportunities.

Quantitative data may show trends, while interviews and community feedback can explain people's experiences.

No single indicator is enough to establish that peace has been achieved.`,

      `29. PRACTICAL CASE STUDY: COMMUNITY RECONSTRUCTION

CASE

A community has experienced years of disagreement over land and political representation. An agreement has stopped immediate violence, but residents remain suspicious of one another.

Schools and public facilities have been damaged. Some families have been displaced, and local businesses have closed.

PEACEBUILDING PLAN

1. Consult affected groups.
2. Identify urgent safety and humanitarian needs.
3. Establish transparent local dialogue.
4. Review land and representation complaints through lawful procedures.
5. Rebuild essential facilities fairly.
6. Support livelihoods.
7. Protect human rights.
8. Include women and young people in decision-making.
9. Establish monitoring and complaint systems.
10. Review progress regularly.

The case shows that lasting peace requires security, justice, recovery and trust-building.`,

      `30. FINAL SUMMARY AND REVISION

Peacebuilding is a long-term process that strengthens relationships and institutions so that disagreements can be managed without violence.

Peacemaking seeks agreements, peacekeeping supports the maintenance of peace under an authorised mandate, and peacebuilding addresses deeper conditions for lasting stability.

Human rights, rule of law, democracy and accountability contribute to peace.

Transitional justice addresses serious past violations through mechanisms such as truth-seeking, prosecutions, reparations and institutional reform.

Reconciliation aims to restore relationships while respecting victims' rights and choices.

International organisations, governments, civil society, women, youth and local communities all have important roles.

Sustainable peace requires justice, inclusion, effective institutions, development and continuous conflict prevention.

REVISION QUESTIONS

1. Define peacebuilding.
2. Distinguish between peacemaking, peacekeeping and peacebuilding.
3. Explain the importance of DDR.
4. Discuss the relationship between human rights and peace.
5. What is transitional justice?
6. Explain five mechanisms of transitional justice.
7. Discuss the importance of reconciliation.
8. Distinguish between refugees and internally displaced persons.
9. Explain the roles of the UN, AU and ECOWAS in peace efforts.
10. Discuss the roles of women and youth in peacebuilding.
11. Identify eight requirements for sustainable peace.
12. Explain how economic recovery can support peace.

GLOSSARY

Peacebuilding, peacemaking, peacekeeping, ceasefire, peace agreement, DDR, security sector reform, human rights, rule of law, transitional justice, reparations, reconciliation, refugee, internally displaced person, sustainable peace and environmental peacebuilding.`
    ]
  ),
  // CHM 263 — Analytical Chemistry I
  {
    id: "chm263-01",
    course: "CHM 263",
    title: "Introduction to Analytical Chemistry",
    description: "Purpose, branches, analytical methods and the stages of chemical analysis.",
    type: "Free",
    content: `INTRODUCTION TO ANALYTICAL CHEMISTRY

Analytical chemistry is the branch of chemistry concerned with identifying substances and determining the amounts of their components.

Two major areas
1. Qualitative analysis identifies the substances or chemical species present in a sample.
2. Quantitative analysis determines how much of a particular substance is present.

Types of analytical methods
Classical methods include gravimetric analysis and titrimetric analysis. Instrumental methods include spectroscopy, chromatography and electrochemical techniques.

Stages of chemical analysis
1. Define the analytical problem.
2. Select a representative sample.
3. Prepare the sample for analysis.
4. Choose a suitable analytical method.
5. Calibrate equipment where necessary.
6. Perform the measurement.
7. Analyse and interpret the results.
8. Report the findings with appropriate units and uncertainty.

Important terms
- Analyte: the substance being measured.
- Matrix: the other components present in the sample.
- Standard: a material with a known or established composition.
- Accuracy: closeness of a result to an accepted reference value.
- Precision: closeness of repeated measurements to one another.
- Sensitivity: how strongly a method responds to a change in analyte concentration.

Applications
Analytical chemistry is used in pharmaceutical quality control, food testing, environmental monitoring, clinical laboratories, mining and industrial production.

A reliable analysis requires suitable sampling, validated procedures, clean equipment and careful recording of observations.`
  },
  {
    id: "chm263-02",
    course: "CHM 263",
    title: "Laboratory Measurements and Analytical Errors",
    description: "Units, significant figures, accuracy, precision and sources of error.",
    type: "Free",
    content: `LABORATORY MEASUREMENTS AND ANALYTICAL ERRORS

Analytical chemistry depends on measurements of mass, volume, temperature, time and concentration.

Common laboratory equipment
- Analytical balance: measures mass accurately.
- Volumetric flask: prepares a solution to a specified volume.
- Pipette: transfers a measured volume.
- Burette: delivers variable volumes, commonly during titration.
- Measuring cylinder: measures liquid volume with less precision than volumetric glassware.

Accuracy and precision
Accuracy describes how close a measurement is to an accepted value. Precision describes how closely repeated measurements agree with one another. Results can be precise without being accurate.

Types of error
1. Systematic error: produces a consistent bias, often due to faulty calibration or method limitations.
2. Random error: causes unpredictable variation between measurements.
3. Gross error: results from major mistakes such as using the wrong reagent or recording a value incorrectly.

Significant figures
Significant figures communicate the precision of a reported measurement. Avoid reporting more digits than the measuring method supports.

Mean
For measurements x1, x2 and x3, the mean is:
Mean = (x1 + x2 + x3) / 3.

Percentage error
Percentage error = |measured value − accepted value| / accepted value × 100%.

Good laboratory practice
Read instruments at eye level, record measurements immediately, use clean glassware, check calibration and repeat measurements where appropriate.

Safety
Wear suitable protective equipment, label solutions clearly and follow the laboratory's chemical handling and waste disposal procedures.`
  },
  {
    id: "chm263-03",
    course: "CHM 263",
    title: "Volumetric Analysis and Titration",
    description: "Titration principles, apparatus, indicators and concentration calculations.",
    type: "Premium",
    content: `VOLUMETRIC ANALYSIS AND TITRATION

Volumetric analysis is a quantitative method in which the volume of a solution of known concentration is used to determine the concentration of another solution.

Titration
A titration involves adding a standard solution from a burette to a measured volume of analyte until the reaction reaches the required endpoint.

Important terms
- Titrant: solution delivered from the burette.
- Analyte: solution being analysed.
- Equivalence point: point at which reactants have combined in the stoichiometric proportions shown by the balanced equation.
- Endpoint: observed signal, often a colour change, used to indicate completion.
- Indicator: substance that changes colour over a suitable range.

Common apparatus
Burette, pipette, conical flask, volumetric flask, funnel and suitable indicator.

Basic titration procedure
1. Rinse the burette with titrant.
2. Fill it and remove air bubbles from the tip.
3. Pipette a measured volume of analyte into a conical flask.
4. Add a few drops of suitable indicator where required.
5. Run the titrant into the flask while swirling.
6. Add titrant dropwise near the endpoint.
7. Record initial and final burette readings.
8. Repeat until concordant titres are obtained.

Calculation
For a reaction where aA reacts with bB:
a × concentration(A) × volume(A) = b × concentration(B) × volume(B), when the reaction is expressed using the appropriate stoichiometric coefficients and volumes are in consistent units.

Example
For a 1:1 reaction, 25.0 cm³ of an acid requires 20.0 cm³ of 0.100 mol dm⁻³ base.
Acid concentration = (0.100 × 20.0) / 25.0 = 0.0800 mol dm⁻³.

Good results depend on correct glassware use, suitable indicators and careful endpoint detection.`
  },
  {
    id: "chm263-04",
    course: "CHM 263",
    title: "Gravimetric Analysis and Precipitation",
    description: "Precipitation, filtration, drying, weighing and gravimetric calculations.",
    type: "Premium",
    content: `GRAVIMETRIC ANALYSIS AND PRECIPITATION

Gravimetric analysis is a quantitative method in which an analyte is converted into a compound of known composition that can be separated and weighed.

Principle
The mass of a suitable product is measured and related to the amount of analyte using the balanced chemical equation and chemical formula.

Precipitation gravimetry
A reagent is added to a sample solution to form a sparingly soluble precipitate containing the analyte.

Qualities of a suitable precipitate
- Low solubility under the working conditions.
- Known and stable chemical composition.
- Particles that can be filtered and washed.
- Minimal contamination by other substances.
- Ability to be dried or converted to a stable weighing form.

Main stages
1. Prepare and dissolve the sample.
2. Add the precipitating reagent under controlled conditions.
3. Allow the precipitate to form and digest where appropriate.
4. Filter the precipitate.
5. Wash away soluble impurities.
6. Dry or ignite as required by the method.
7. Cool in a desiccator where appropriate.
8. Weigh to constant mass.

Sources of error
Incomplete precipitation, loss during filtration, contamination, inadequate washing, incomplete drying and absorption of moisture can affect the result.

Gravimetric factor
The gravimetric factor is the ratio of the mass of analyte represented to the mass of the weighing form, based on the balanced chemical relationship.

Applications
Gravimetry can be used in the determination of certain metal ions, sulphate and other analytes that form suitable stable compounds.

The method is often highly accurate when precipitation, separation and weighing are carefully controlled.`
  },
  {
    id: "chm263-05",
    course: "CHM 263",
    title: "Calibration, Quality Control and Analytical Results",
    description: "Calibration curves, blanks, standards, detection limits and quality assurance.",
    type: "Premium",
    content: `CALIBRATION, QUALITY CONTROL AND ANALYTICAL RESULTS

Calibration establishes the relationship between an instrument's response and known quantities of an analyte.

Calibration standards
Standards contain known analyte concentrations. A series of standards can be measured to produce a calibration curve.

Calibration curve
The instrument response is plotted against known concentration. Within a suitable linear range, the relationship may be expressed as:
y = mx + c
where y is instrument response, x is concentration, m is the slope and c is the intercept.

Unknown concentration
The response of an unknown sample can be measured and its concentration estimated from the calibration relationship, provided the sample is within the validated range.

Blanks
A reagent blank contains the reagents used in the method but excludes the analyte. It helps identify background signals or contamination.

Quality control
Quality control checks whether an analytical procedure continues to produce acceptable results. It may involve control samples, duplicate measurements, standards and reference materials.

Detection and quantification
The limit of detection is the lowest amount that can be distinguished from background with a specified level of confidence. The limit of quantification is the lowest amount that can be measured with acceptable performance under the method conditions.

Good reporting
A laboratory report should identify the sample, method, result, units, relevant conditions and any important limitations or uncertainty.

Quality assurance
Quality assurance is the broader system of procedures, training, documentation and checks used to support reliable laboratory results.

Never extrapolate a calibration curve beyond its validated range without justification.`
  },

  // CHM 271 — Organic Chemistry I
  {
    id: "chm271-01",
    course: "CHM 271",
    title: "Introduction to Organic Chemistry",
    description: "Carbon compounds, bonding, molecular structures and functional groups.",
    type: "Free",
    content: `INTRODUCTION TO ORGANIC CHEMISTRY

Organic chemistry is the study of carbon-containing compounds, especially their structures, properties, reactions and preparation.

Why carbon is important
Carbon has four valence electrons and can form four covalent bonds. It can bond with itself to form chains, branches and rings, producing a very large variety of compounds.

Types of bonds
- Single bond: one shared pair of electrons.
- Double bond: two shared pairs of electrons.
- Triple bond: three shared pairs of electrons.

Structural representation
Molecular formula shows the number of each type of atom. Structural formula shows how atoms are connected. Displayed and skeletal formulae provide additional ways of representing organic molecules.

Functional groups
A functional group is an atom or group of atoms responsible for characteristic chemical reactions.

Examples
- Alcohol: hydroxyl group, –OH.
- Aldehyde: –CHO.
- Ketone: carbonyl group within a carbon chain.
- Carboxylic acid: –COOH.
- Amine: nitrogen-containing functional group.
- Alkene: carbon-carbon double bond.
- Alkyne: carbon-carbon triple bond.

Homologous series
Members of a homologous series have the same functional group and general formula, with successive members commonly differing by a –CH2– unit.

Importance
Organic compounds are found in fuels, medicines, plastics, dyes, food components and biological molecules.

Understanding structure and functional groups helps predict the physical properties and chemical reactions of organic compounds.`
  },
  {
    id: "chm271-02",
    course: "CHM 271",
    title: "Alkanes, Alkenes and Alkynes",
    description: "Properties, structures, naming and characteristic reactions of hydrocarbons.",
    type: "Free",
    content: `ALKANES, ALKENES AND ALKYNES

Hydrocarbons are organic compounds made up of carbon and hydrogen.

Alkanes
Alkanes are saturated hydrocarbons containing carbon-carbon single bonds. For open-chain alkanes, the general formula is CnH2n+2.
Examples include methane, ethane, propane and butane.

Alkenes
Alkenes contain at least one carbon-carbon double bond. For open-chain compounds with one double bond, the general formula is CnH2n.
Examples include ethene and propene.

Alkynes
Alkynes contain at least one carbon-carbon triple bond. For open-chain compounds with one triple bond, the general formula is CnH2n−2.
Examples include ethyne and propyne.

Physical properties
Hydrocarbons are generally non-polar and have low solubility in water. Boiling points usually increase with molecular size. Branching can affect boiling point.

Characteristic reactions
Alkanes commonly undergo combustion and substitution reactions.
Alkenes and alkynes undergo addition reactions because of their multiple bonds. They can also undergo combustion.

Combustion
Complete combustion of hydrocarbons produces carbon dioxide and water when oxygen is sufficient. Incomplete combustion may produce carbon monoxide or carbon.

Uses
Hydrocarbons are used as fuels and as raw materials in the manufacture of plastics, solvents and other chemicals.

Safety
Many hydrocarbons are flammable. Laboratory handling requires good ventilation and the avoidance of ignition sources.`
  },
  {
    id: "chm271-03",
    course: "CHM 271",
    title: "IUPAC Nomenclature of Organic Compounds",
    description: "Selecting parent chains, numbering and naming common organic compounds.",
    type: "Premium",
    content: `IUPAC NOMENCLATURE OF ORGANIC COMPOUNDS

IUPAC nomenclature provides a systematic method for naming chemical compounds.

Basic steps
1. Identify the principal functional group.
2. Select the longest suitable parent chain containing the principal group.
3. Number the chain to give the principal functional group and important substituents the appropriate lowest locants under IUPAC rules.
4. Identify and name substituents.
5. Arrange substituent prefixes alphabetically, ignoring multiplicative prefixes such as di- when alphabetising.
6. Use the appropriate suffix for the principal functional group.
7. Write the complete name with correct punctuation.

Parent chain roots
1 carbon: meth-
2 carbons: eth-
3 carbons: prop-
4 carbons: but-
5 carbons: pent-
6 carbons: hex-
7 carbons: hept-
8 carbons: oct-

Hydrocarbon suffixes
-ane indicates an alkane.
-ene indicates an alkene.
-yne indicates an alkyne.

Examples
CH4: methane.
CH3CH3: ethane.
CH2=CH2: ethene.
CH≡CH: ethyne.
CH3CH2OH: ethanol.

Substituents
A group formed by removing hydrogen from an alkane may be named as an alkyl substituent. Examples include methyl and ethyl.

Multiple substituents
Prefixes such as di-, tri- and tetra- indicate repeated substituents. Their positions are shown using numbers.

Functional groups
Alcohols commonly use the suffix -ol, aldehydes -al, ketones -one and carboxylic acids -oic acid.

Accurate naming requires careful identification of the parent structure and correct numbering.`
  },
  {
    id: "chm271-04",
    course: "CHM 271",
    title: "Isomerism and Stereochemistry",
    description: "Structural isomers, stereoisomers, geometric isomerism and chirality.",
    type: "Premium",
    content: `ISOMERISM AND STEREOCHEMISTRY

Isomers are compounds with the same molecular formula but different arrangements of atoms or different spatial arrangements.

Structural isomerism
Structural isomers differ in the connectivity of their atoms.

Types include:
- Chain isomerism: different arrangements of the carbon skeleton.
- Position isomerism: the same functional group occurs at different positions.
- Functional group isomerism: compounds have different functional groups despite having the same molecular formula.

Stereoisomerism
Stereoisomers have the same connectivity but differ in the three-dimensional arrangement of atoms.

Geometric isomerism
Restricted rotation around a carbon-carbon double bond can produce different arrangements. In suitable cases, cis/trans or E/Z notation is used to describe these arrangements.

Optical isomerism
A chiral molecule is not superimposable on its mirror image. A common cause of chirality is a tetrahedral carbon attached to four different groups.

Enantiomers
Enantiomers are stereoisomers that are non-superimposable mirror images. They can rotate plane-polarised light in opposite directions and may behave differently in biological systems.

Diastereomers
Diastereomers are stereoisomers that are not mirror images of one another.

Importance
Stereochemistry is important in drug action, biological recognition, flavour, fragrance and the properties of materials.

Study approach
Draw structures carefully, identify connectivity first and then examine the three-dimensional arrangement. Do not assume that compounds with the same molecular formula must have the same properties.`
  },
  {
    id: "chm271-05",
    course: "CHM 271",
    title: "Organic Reaction Mechanisms",
    description: "Bond breaking, reaction intermediates, substitution and addition reactions.",
    type: "Premium",
    content: `ORGANIC REACTION MECHANISMS

A reaction mechanism describes the sequence of steps through which reactants are converted into products.

Bond breaking
- Homolytic cleavage: each atom receives one electron from the shared bond, producing radicals.
- Heterolytic cleavage: one atom receives both bonding electrons, producing ions.

Reactive intermediates
Carbocations are positively charged carbon species. Carbanions carry a negative charge on carbon. Free radicals contain an unpaired electron.

Nucleophiles and electrophiles
A nucleophile donates an electron pair to form a bond. An electrophile accepts an electron pair.

Substitution reactions
In substitution, one atom or group in a molecule is replaced by another. Nucleophilic substitution reactions include SN1 and SN2 pathways.

SN1 mechanism
The reaction proceeds through a carbocation intermediate. Its rate-determining step commonly involves formation of the carbocation, so the rate depends on the substrate concentration.

SN2 mechanism
The nucleophile attacks as the leaving group departs in one concerted step. The rate depends on both substrate and nucleophile concentrations.

Addition reactions
Addition occurs when atoms or groups add across a multiple bond. Alkenes commonly undergo electrophilic addition.

Elimination reactions
Elimination removes atoms or groups from a molecule, often producing a carbon-carbon double bond.

Factors affecting mechanisms
Substrate structure, nucleophile strength, solvent, leaving-group ability, temperature and steric effects can influence the pathway.

Mechanism diagrams
Curved arrows show the movement of electron pairs. They should begin at an electron source, such as a lone pair or bond, and point towards where the electrons move.`
  },

  // ENT 211 — Entrepreneurship and Innovation
  {
    id: "ent211-01",
    course: "ENT 211",
    title: "Introduction to Entrepreneurship",
    description: "Meaning, characteristics, roles and importance of entrepreneurs.",
    type: "Free",
    content: `INTRODUCTION TO ENTREPRENEURSHIP

Entrepreneurship is the process of identifying opportunities, organising resources and creating value through a business or other venture while managing uncertainty and risk.

Who is an entrepreneur?
An entrepreneur is a person who identifies an opportunity and takes action to establish or develop a venture.

Characteristics of entrepreneurs
- Creativity and innovation.
- Willingness to take calculated risks.
- Initiative and self-motivation.
- Problem-solving ability.
- Persistence and adaptability.
- Leadership and decision-making.
- Ability to recognise opportunities.

Functions of an entrepreneur
An entrepreneur identifies customer needs, develops products or services, organises labour and capital, makes business decisions and coordinates business activities.

Importance to the economy
Entrepreneurship can create employment, introduce new products, encourage competition, increase income and support economic development.

Types of entrepreneurship
Small-business entrepreneurship focuses on operating a relatively small venture. Social entrepreneurship addresses social or environmental problems through sustainable solutions. Innovative entrepreneurship introduces new products, processes or business models.

Entrepreneurial risk
Risk refers to uncertainty about outcomes. Entrepreneurs should research opportunities, estimate costs, understand customers and plan for possible difficulties.

Entrepreneurship is not limited to starting a large company. A small service, farm, workshop or digital business can also be entrepreneurial.

Key lesson
A successful venture begins with a real need, a practical solution and a clear understanding of the people who will use or pay for it.`
  },
  {
    id: "ent211-02",
    course: "ENT 211",
    title: "Business Opportunities and Idea Generation",
    description: "Identifying customer needs, generating ideas and assessing opportunities.",
    type: "Free",
    content: `BUSINESS OPPORTUNITIES AND IDEA GENERATION

A business idea is a concept for a product or service. A business opportunity is an idea that has a realistic possibility of creating value for customers and sustaining a venture.

Sources of business ideas
- Problems experienced by individuals and communities.
- Unmet customer needs.
- Changes in technology.
- New trends and lifestyles.
- Personal skills and professional experience.
- Improvements to existing products or services.
- Local resources and market gaps.

Idea generation techniques
Brainstorming encourages participants to suggest many ideas without immediate criticism. Observation helps identify everyday problems. Customer interviews reveal needs and frustrations. Mind mapping connects related ideas.

Assessing an opportunity
1. Identify the target customers.
2. Define the problem being solved.
3. Study existing alternatives and competitors.
4. Estimate customer demand.
5. Determine the resources and skills required.
6. Estimate costs and possible revenue.
7. Consider legal, ethical and environmental issues.

Market research
Primary research collects new information through surveys, interviews and observation. Secondary research uses existing reports, publications and available data.

Value proposition
A value proposition explains why customers should choose a product or service. It should identify the problem addressed, the benefit offered and what makes the solution useful.

Common mistakes
Do not assume that friends and family represent the whole market. Do not invest heavily before testing demand. Avoid copying a business without understanding its customers and costs.

A good business opportunity should be desirable to customers, feasible to deliver and capable of generating sustainable value.`
  },
  {
    id: "ent211-03",
    course: "ENT 211",
    title: "Business Planning and Business Models",
    description: "Business plans, value propositions, revenue models and operational planning.",
    type: "Premium",
    content: `BUSINESS PLANNING AND BUSINESS MODELS

A business plan is a written document explaining a business idea, its objectives, market, operations, resources and financial expectations.

Importance of a business plan
It provides direction, helps identify risks, supports decision-making and can be used when seeking funding or business partners.

Main sections
1. Executive summary: brief overview of the business.
2. Business description: what the business does and its objectives.
3. Market analysis: target customers, demand and competitors.
4. Product or service description: the value offered.
5. Marketing strategy: how customers will be reached.
6. Operations plan: how the business will deliver its product or service.
7. Management plan: roles and responsibilities.
8. Financial plan: startup costs, operating expenses, revenue and cash flow.
9. Risk assessment: possible challenges and responses.

Business model
A business model explains how a venture creates, delivers and captures value.

Common revenue models
- Direct sales: customers pay for products.
- Subscription: customers pay regularly for access.
- Commission: the business earns a fee from transactions.
- Advertising: revenue comes from advertisers.
- Service fees: customers pay for work performed.

Startup costs
Startup costs may include equipment, registration, rent, inventory, software, marketing and initial working capital.

Cash flow
Cash flow tracks money entering and leaving a business. A venture can make sales and still experience financial difficulty if customers pay late or expenses fall due before revenue arrives.

Reviewing the plan
A business plan should be updated when customer needs, costs, competitors or operating conditions change.`
  },
  {
    id: "ent211-04",
    course: "ENT 211",
    title: "Marketing, Customer Relations and Sales",
    description: "Market segmentation, marketing mix, promotion and customer retention.",
    type: "Premium",
    content: `MARKETING, CUSTOMER RELATIONS AND SALES

Marketing is the process of understanding customer needs and creating, communicating and delivering value to customers.

Market segmentation
A market can be divided into groups based on factors such as location, age range, income, lifestyle, interests or buying behaviour.

Target market
The target market is the group of customers a business chooses to serve.

The marketing mix: 4Ps
- Product: the good or service offered.
- Price: the amount customers pay and the pricing approach.
- Place: how the product reaches customers.
- Promotion: how the business communicates with potential buyers.

For service businesses, the extended marketing mix may include people, process and physical evidence.

Promotion methods
Advertising, personal selling, public relations, sales promotion, direct marketing and digital marketing can help a business reach customers.

Customer relations
Good customer relations involve listening, clear communication, honesty, timely service and effective complaint handling.

Customer retention
A business can encourage repeat purchases through consistent quality, reliable delivery, fair treatment, useful follow-up and appropriate loyalty programmes.

Sales process
1. Identify potential customers.
2. Understand their needs.
3. Explain the product's benefits accurately.
4. Respond to questions.
5. Agree on the transaction.
6. Provide after-sales support.

Marketing ethics
Avoid false claims, misleading prices, misuse of customer information and deceptive advertising.

Effective marketing is based on customer understanding and a product or service that delivers the promised value.`
  },
  {
    id: "ent211-05",
    course: "ENT 211",
    title: "Entrepreneurial Finance, Risk and Growth",
    description: "Startup finance, budgeting, financial records, risk management and business growth.",
    type: "Premium",
    content: `ENTREPRENEURIAL FINANCE, RISK AND GROWTH

Entrepreneurial finance concerns how a business obtains, manages and uses money to start, operate and expand.

Sources of finance
- Personal savings.
- Contributions from family or business partners.
- Bank loans and other credit facilities.
- Grants and competitions.
- Angel investors.
- Venture capital for suitable high-growth ventures.
- Reinvested business profits.

Budgeting
A budget estimates expected income and expenditure over a period. It helps the entrepreneur plan spending and monitor performance.

Basic financial records
Sales records show income from transactions. Expense records track costs. Cash records monitor money received and paid. Inventory records track stock. These records help owners understand the financial position of the business.

Profit
Profit = Total revenue − Total costs.

Break-even point
The break-even point is the level of sales at which total revenue equals total costs.

For a simple single-product model:
Break-even units = Fixed costs / (Selling price per unit − Variable cost per unit).

Risk management
Identify possible risks, estimate their likelihood and impact, choose a response and review the outcome.

Common business risks
Market changes, cash shortages, equipment failure, supply interruptions, cyber threats, legal non-compliance and competition.

Business growth strategies
A business may grow by reaching new customers, introducing new products, improving service quality, entering new locations or adopting more efficient technology.

Responsible growth
Expansion should be supported by adequate cash flow, capable staff, reliable systems and an understanding of customer demand.

Financial discipline
Separate personal and business funds, keep accurate records, monitor cash flow and make borrowing decisions carefully.`
  },

  // CHM 284 — Structure and Bonding
  {
    id: "chm284-01",
    course: "CHM 284",
    title: "Atomic Structure and Electronic Configuration",
    description: "Subatomic particles, atomic orbitals, quantum numbers and electron arrangement.",
    type: "Free",
    content: `ATOMIC STRUCTURE AND ELECTRONIC CONFIGURATION

An atom consists of a small, dense nucleus surrounded by electrons.

Subatomic particles
- Proton: positively charged particle in the nucleus.
- Neutron: neutral particle in the nucleus.
- Electron: negatively charged particle found in atomic orbitals.

Atomic number and mass number
Atomic number is the number of protons in an atom. Mass number is the total number of protons and neutrons in the nucleus.

Isotopes
Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons.

Atomic orbitals
An orbital is a region of space described by a wavefunction in which an electron has a high probability of being found.

Types of orbitals
s orbitals are spherical. p orbitals have two main lobes. d and f orbitals have more complex shapes.

Quantum numbers
- Principal quantum number (n): indicates the main energy level.
- Azimuthal quantum number (l): indicates subshell type.
- Magnetic quantum number (ml): describes orbital orientation.
- Spin quantum number (ms): describes electron spin.

Electron configuration
Electrons occupy orbitals according to the Aufbau principle, Pauli exclusion principle and Hund's rule.

Examples
Hydrogen: 1s¹.
Helium: 1s².
Lithium: 1s² 2s¹.
Carbon: 1s² 2s² 2p².

Electron configuration helps explain periodic trends, chemical bonding and the reactivity of elements.`
  },
  {
    id: "chm284-02",
    course: "CHM 284",
    title: "Chemical Bonds and Bond Polarity",
    description: "Ionic, covalent and metallic bonding, electronegativity and bond dipoles.",
    type: "Free",
    content: `CHEMICAL BONDS AND BOND POLARITY

Chemical bonding explains how atoms or ions are held together in substances.

Ionic bonding
Ionic bonding involves electrostatic attraction between oppositely charged ions. It commonly forms when electrons are transferred from one atom to another.

Covalent bonding
Covalent bonding involves the sharing of electron pairs between atoms. It is common between non-metal elements.

Metallic bonding
Metallic bonding is described as attraction between positive metal ion cores and delocalised electrons.

Electronegativity
Electronegativity is the tendency of an atom in a chemical bond to attract shared electrons.

Bond polarity
When bonded atoms have different electronegativities, the shared electrons may be distributed unequally. This creates partial charges and a polar bond.

Non-polar covalent bonds
A bond between atoms with the same or very similar electronegativities is generally non-polar.

Molecular polarity
Molecular polarity depends on both bond polarities and molecular geometry. A molecule may contain polar bonds but have no overall dipole if the bond dipoles cancel because of symmetry.

Examples
Water has polar O–H bonds and a bent shape, giving it an overall dipole. Carbon dioxide has polar C=O bonds, but its linear geometry causes the bond dipoles to cancel.

Importance
Bonding influences melting point, boiling point, solubility, electrical conductivity and chemical reactivity.`
  },
  {
    id: "chm284-03",
    course: "CHM 284",
    title: "Molecular Geometry and VSEPR Theory",
    description: "Electron-pair repulsion, molecular shapes, bond angles and lone-pair effects.",
    type: "Premium",
    content: `MOLECULAR GEOMETRY AND VSEPR THEORY

Molecular geometry describes the three-dimensional arrangement of atoms in a molecule.

VSEPR theory
Valence Shell Electron Pair Repulsion theory states that electron domains around a central atom arrange themselves to minimise repulsion.

Electron domains
A single bond, double bond or triple bond is counted as one electron domain for basic VSEPR geometry. A lone pair is also one electron domain.

Common geometries
- Two electron domains: linear, approximately 180°.
- Three electron domains: trigonal planar, approximately 120°.
- Four electron domains: tetrahedral, approximately 109.5°.
- Five electron domains: trigonal bipyramidal.
- Six electron domains: octahedral.

Lone-pair effects
Lone pairs generally repel more strongly than bonding pairs. They can reduce bond angles and change the molecular shape.

Examples
CO2: linear.
BF3: trigonal planar.
CH4: tetrahedral.
NH3: trigonal pyramidal.
H2O: bent.

Electron geometry and molecular shape
Electron geometry considers all electron domains. Molecular shape describes the arrangement of atoms only.

Polarity and shape
Molecular shape helps determine whether bond dipoles cancel. Symmetrical molecules may be non-polar even when individual bonds are polar.

Limitations
VSEPR is a useful model for predicting many main-group molecular shapes, but it does not fully explain all bonding and geometry, particularly in complex transition-metal compounds.

To predict a shape, draw the Lewis structure, identify the central atom, count electron domains and determine the arrangement that minimises repulsion.`
  },
  {
    id: "chm284-04",
    course: "CHM 284",
    title: "Valence Bond Theory and Hybridisation",
    description: "Orbital overlap, sigma and pi bonds, and common hybrid orbitals.",
    type: "Premium",
    content: `VALENCE BOND THEORY AND HYBRIDISATION

Valence bond theory describes covalent bonding in terms of overlap between atomic orbitals containing unpaired electrons.

Orbital overlap
When suitable atomic orbitals overlap, electrons can be shared between atoms and a covalent bond can form.

Sigma bonds
A sigma (σ) bond forms through head-on overlap along the internuclear axis. A single bond is generally a sigma bond.

Pi bonds
A pi (π) bond forms through sideways overlap of parallel p orbitals. A double bond commonly contains one sigma and one pi bond. A triple bond commonly contains one sigma and two pi bonds.

Hybridisation
Hybridisation is a model in which atomic orbitals on the same atom combine to form hybrid orbitals with particular orientations.

Common hybridisation models
- sp: two hybrid orbitals; associated with linear arrangements.
- sp2: three hybrid orbitals; associated with trigonal planar arrangements.
- sp3: four hybrid orbitals; associated with tetrahedral arrangements.

Examples
In the basic model, carbon in methane is sp3 hybridised. Carbon atoms in ethene are commonly described as sp2 hybridised. Carbon atoms in ethyne are commonly described as sp hybridised.

Relationship to geometry
Hybridisation provides a model for explaining the direction of bonds and the geometry of many molecules.

Limitations
Hybridisation is a useful bonding model, but it should not be treated as a literal physical mixing process that occurs independently of the molecule's overall electronic structure.

Remember
Sigma and pi describe types of orbital overlap, while hybridisation describes a model of orbital combinations on an atom.`
  },
  {
    id: "chm284-05",
    course: "CHM 284",
    title: "Molecular Orbital Theory and Intermolecular Forces",
    description: "Bonding and antibonding orbitals, bond order and intermolecular attractions.",
    type: "Premium",
    content: `MOLECULAR ORBITAL THEORY AND INTERMOLECULAR FORCES

Molecular orbital theory describes electrons as occupying orbitals that extend over a molecule rather than being restricted to a single bond between two atoms.

Formation of molecular orbitals
Atomic orbitals of suitable energy and symmetry combine to form molecular orbitals.

Bonding molecular orbitals
A bonding molecular orbital is lower in energy than the atomic orbitals from which it forms and can stabilise a molecule.

Antibonding molecular orbitals
An antibonding molecular orbital is higher in energy and is represented with an asterisk, such as σ* or π*.

Bond order
Bond order = (number of bonding electrons − number of antibonding electrons) / 2.

A higher bond order often corresponds to a stronger and shorter bond, although actual bond properties depend on the molecule and its electronic structure.

Intermolecular forces
Intermolecular forces are attractions between separate molecules or particles.

Major types
- London dispersion forces: arise from temporary and induced dipoles and occur in all atoms and molecules.
- Dipole-dipole forces: attractions between permanent molecular dipoles.
- Hydrogen bonding: a particularly important attraction involving hydrogen bonded to highly electronegative atoms, commonly N, O or F, and an available lone pair.

Effects on physical properties
Intermolecular forces influence boiling point, melting point, viscosity, surface tension and solubility.

Comparison
Intermolecular forces are generally weaker than covalent or ionic bonds within substances, but they strongly affect the behaviour of liquids and molecular solids.

Study reminder
Do not confuse a chemical bond holding atoms together within a molecule with an intermolecular force acting between separate particles.`
  },

  // CHM 252 — Physical Chemistry I
  {
    id: "chm252-01",
    course: "CHM 252",
    title: "Introduction to Physical Chemistry",
    description: "Matter, energy, states of matter and the basic principles of physical chemistry.",
    type: "Free",
    content: `INTRODUCTION TO PHYSICAL CHEMISTRY

Physical chemistry applies the principles of physics and mathematics to understand chemical systems, their properties and the changes they undergo.

Major areas of physical chemistry
1. Thermodynamics: studies heat, work, energy and spontaneity.
2. Chemical kinetics: studies reaction rates and the factors affecting them.
3. Chemical equilibrium: studies the balance between forward and reverse reactions.
4. Quantum chemistry: explains atomic and molecular behaviour using quantum principles.
5. Electrochemistry: studies the relationship between chemical reactions and electrical energy.

States of matter
Matter commonly exists as solids, liquids and gases.

Solids have definite shape and volume. Their particles are closely packed and usually vibrate around fixed positions.

Liquids have definite volume but take the shape of their containers. Their particles can move past one another.

Gases have no fixed shape or volume. Their particles move freely and are widely separated.

Energy
Energy is the capacity to do work or transfer heat. Chemical systems can exchange energy with their surroundings.

Temperature and heat
Temperature measures the thermal state of a system, while heat is energy transferred because of a temperature difference.

Importance
Physical chemistry helps explain industrial processes, chemical reactions, material properties, energy conversion and environmental processes.`
  },
  {
    id: "chm252-02",
    course: "CHM 252",
    title: "Gas Laws and the Ideal Gas Equation",
    description: "Boyle's law, Charles's law, Avogadro's law and ideal gas calculations.",
    type: "Free",
    content: `GAS LAWS AND THE IDEAL GAS EQUATION

Gas laws describe relationships among pressure, volume, temperature and the amount of gas.

Boyle's law
For a fixed amount of gas at constant temperature, pressure is inversely proportional to volume.

P1V1 = P2V2

Charles's law
For a fixed amount of gas at constant pressure, volume is directly proportional to absolute temperature.

V1/T1 = V2/T2

Avogadro's law
At constant temperature and pressure, the volume of a gas is directly proportional to the number of moles.

V1/n1 = V2/n2

Gay-Lussac's pressure law
For a fixed amount of gas at constant volume, pressure is directly proportional to absolute temperature.

P1/T1 = P2/T2

Ideal gas equation
PV = nRT

Where:
P = pressure
V = volume
n = amount of gas in moles
R = gas constant
T = absolute temperature in kelvin

The value of R depends on the units used. A common value is 0.08206 L atm mol⁻¹ K⁻¹.

Temperature conversion
Temperature in kelvin = temperature in Celsius + 273.15.

Example
A gas occupies 2.0 L at 1.0 atm. If temperature remains constant and pressure increases to 2.0 atm:

P1V1 = P2V2

V2 = (1.0 × 2.0)/2.0 = 1.0 L.

Limitations of the ideal gas model
Real gas particles have volume and experience intermolecular attractions. Deviations from ideal behaviour become important at high pressure and low temperature.`
  },
  {
    id: "chm252-03",
    course: "CHM 252",
    title: "Chemical Thermodynamics",
    description: "Systems, surroundings, internal energy, heat, work and the first law.",
    type: "Premium",
    content: `CHEMICAL THERMODYNAMICS

Thermodynamics studies energy changes associated with physical and chemical processes.

Basic terms
A system is the part of the universe selected for study. The surroundings are everything outside the system. The boundary separates the system from its surroundings.

Types of systems
- Open system: exchanges matter and energy with its surroundings.
- Closed system: exchanges energy but not matter.
- Isolated system: exchanges neither matter nor energy.

State functions
A state function depends only on the present state of a system, not on the path taken to reach it. Examples include internal energy, enthalpy, pressure and temperature.

Internal energy
Internal energy, U, is the total microscopic energy of a system.

First law of thermodynamics
Energy is conserved. It cannot be created or destroyed, but it can be transferred or transformed.

Using the chemistry sign convention:
ΔU = q + w

Where q is heat absorbed by the system and w is work done on the system.

Enthalpy
Enthalpy is defined as:
H = U + PV

At constant pressure, the enthalpy change is equal to the heat exchanged under the appropriate conditions:
ΔH = qp.

Exothermic reactions
An exothermic reaction releases heat to the surroundings and generally has a negative enthalpy change.

Endothermic reactions
An endothermic reaction absorbs heat from the surroundings and generally has a positive enthalpy change.

Hess's law
The total enthalpy change for a reaction is independent of the route taken, provided the initial and final states are the same.

Applications
Thermodynamics helps explain energy changes in combustion, industrial chemical production, phase transitions and biological processes.`
  },
  {
    id: "chm252-04",
    course: "CHM 252",
    title: "Chemical Equilibrium and Equilibrium Constants",
    description: "Dynamic equilibrium, equilibrium expressions and Le Chatelier's principle.",
    type: "Premium",
    content: `CHEMICAL EQUILIBRIUM AND EQUILIBRIUM CONSTANTS

Chemical equilibrium occurs in a reversible reaction when the forward and reverse reaction rates become equal.

Dynamic equilibrium
At equilibrium, reactions continue in both directions, but the concentrations of reactants and products remain constant under fixed conditions.

General reaction
aA + bB ⇌ cC + dD

Equilibrium constant in terms of concentration:
Kc = [C]^c[D]^d / ([A]^a[B]^b)

Pure solids and pure liquids are omitted from the equilibrium expression.

Meaning of K
A large K value indicates that products are favoured at equilibrium.
A small K value indicates that reactants are favoured.
The value of K depends on temperature.

Reaction quotient
Q has the same form as the equilibrium expression but uses the current concentrations.

- If Q < K, the reaction proceeds towards products.
- If Q > K, the reaction proceeds towards reactants.
- If Q = K, the system is at equilibrium.

Le Chatelier's principle
When a system at equilibrium is disturbed, it shifts in a direction that tends to oppose the disturbance.

Effects of changes
Concentration: adding a reactant generally favours product formation.
Pressure: for gaseous systems, increasing pressure generally favours the side with fewer gas molecules.
Temperature: increasing temperature favours the endothermic direction.
Catalyst: speeds up the attainment of equilibrium but does not change the equilibrium constant.

Importance
Equilibrium principles are applied in industrial production, acid-base chemistry, solubility and biological systems.`
  },
  {
    id: "chm252-05",
    course: "CHM 252",
    title: "Chemical Kinetics and Reaction Rates",
    description: "Reaction rates, rate laws, activation energy and factors affecting reaction speed.",
    type: "Premium",
    content: `CHEMICAL KINETICS AND REACTION RATES

Chemical kinetics is the study of reaction rates and the factors that influence them.

Reaction rate
Reaction rate measures how quickly reactants are consumed or products are formed.

For a reaction:
A → B

Rate = -Δ[A]/Δt = Δ[B]/Δt

The negative sign indicates that reactant concentration decreases with time.

Factors affecting reaction rates
1. Concentration: increasing reactant concentration often increases collision frequency.
2. Temperature: increasing temperature usually increases the proportion of molecules with sufficient energy to react.
3. Surface area: smaller solid particles expose more surface area.
4. Catalysts: provide an alternative reaction pathway with lower activation energy.
5. Nature of reactants: different substances have different chemical reactivities.

Rate law
For a reaction involving A and B:
Rate = k[A]^m[B]^n

Where k is the rate constant and m and n are reaction orders determined experimentally.

Order of reaction
The overall order is the sum of the powers of concentration terms in the experimentally determined rate law.

Activation energy
Activation energy is the minimum energy barrier that reacting particles must overcome along a reaction pathway.

Arrhenius equation
k = A e^(-Ea/RT)

Where:
k = rate constant
A = frequency factor
Ea = activation energy
R = gas constant
T = absolute temperature

Catalysis
A catalyst increases reaction rate without being consumed overall. It does not change the equilibrium position.

Applications
Kinetics is useful in pharmaceutical development, food preservation, industrial manufacturing and understanding environmental chemical reactions.`
  },

  // CHM 282 — Inorganic Chemistry I
  {
    id: "chm282-01",
    course: "CHM 282",
    title: "Introduction to Inorganic Chemistry",
    description: "Elements, periodic classification, metals, non-metals and inorganic compounds.",
    type: "Free",
    content: `INTRODUCTION TO INORGANIC CHEMISTRY

Inorganic chemistry studies the properties, structures, reactions and preparation of inorganic substances, including metals, minerals, salts and coordination compounds.

Elements
An element is a pure substance made up of atoms with the same atomic number.

Periodic table
The periodic table arranges elements according to increasing atomic number and recurring chemical properties.

Groups
Vertical columns are called groups. Elements in the same group often have similar valence electron arrangements and related chemical properties.

Periods
Horizontal rows are called periods. The period number generally indicates the highest principal energy level occupied by electrons in the ground-state atom.

Metals
Metals generally conduct heat and electricity, are often malleable and tend to form positive ions.

Non-metals
Non-metals often have lower electrical conductivity and may form covalent compounds or negative ions.

Metalloids
Metalloids have properties intermediate between metals and non-metals.

Inorganic compounds
Examples include sodium chloride, calcium carbonate, sulphuric acid and metal oxides.

Oxidation state
Oxidation state is a formal number assigned to an atom using agreed electron-accounting rules. It helps describe redox reactions and compound composition.

Applications
Inorganic chemistry is important in agriculture, medicine, construction, electronics, metallurgy, environmental science and industrial manufacturing.`
  },
  {
    id: "chm282-02",
    course: "CHM 282",
    title: "Periodic Properties of Elements",
    description: "Atomic radius, ionisation energy, electron affinity and electronegativity.",
    type: "Free",
    content: `PERIODIC PROPERTIES OF ELEMENTS

Periodic properties are chemical and physical characteristics that show repeating patterns across the periodic table.

Atomic radius
Atomic radius is a measure of atomic size. It generally decreases across a period because increasing nuclear charge attracts electrons more strongly. It generally increases down a group because additional electron shells are occupied.

Ionisation energy
Ionisation energy is the energy required to remove an electron from a gaseous atom or ion.

General trend:
- Across a period, first ionisation energy generally increases.
- Down a group, it generally decreases.

Electron affinity
Electron affinity describes the energy change when a gaseous atom gains an electron. Trends are more complex than those of atomic radius and ionisation energy.

Electronegativity
Electronegativity describes the ability of an atom in a chemical bond to attract shared electrons. It generally increases across a period and decreases down a group.

Metallic character
Metallic character generally increases down a group and decreases across a period.

Factors affecting periodic trends
- Nuclear charge.
- Number of occupied electron shells.
- Shielding effect.
- Electron-electron repulsion.
- Stability of electronic configurations.

Importance
Periodic trends help predict bond formation, ion formation, chemical reactivity and the properties of elements.

Remember
Periodic trends are general patterns, not absolute rules. Some elements show exceptions because of electron configuration and subshell stability.`
  },
  {
    id: "chm282-03",
    course: "CHM 282",
    title: "Oxidation, Reduction and Redox Reactions",
    description: "Oxidation numbers, electron transfer and balancing redox equations.",
    type: "Premium",
    content: `OXIDATION, REDUCTION AND REDOX REACTIONS

Redox reactions involve oxidation and reduction occurring together.

Oxidation
Oxidation can be described as loss of electrons or an increase in oxidation number.

Reduction
Reduction can be described as gain of electrons or a decrease in oxidation number.

Memory aid
OIL RIG: Oxidation Is Loss; Reduction Is Gain of electrons.

Oxidising agent
An oxidising agent accepts electrons and is reduced.

Reducing agent
A reducing agent donates electrons and is oxidised.

Oxidation number rules
1. An element in its free form has oxidation number zero.
2. A monatomic ion has an oxidation number equal to its charge.
3. Oxygen is usually −2, with recognised exceptions.
4. Hydrogen is usually +1 when bonded to non-metals and −1 in many metal hydrides.
5. The sum of oxidation numbers in a neutral compound is zero.
6. The sum in a polyatomic ion equals the ion's charge.

Example
In Mg + Cu²⁺ → Mg²⁺ + Cu:
Magnesium changes from 0 to +2 and is oxidised.
Copper changes from +2 to 0 and is reduced.

Balancing redox equations
The half-reaction method separates oxidation and reduction processes. Balance atoms other than oxygen and hydrogen first, then balance oxygen using water and hydrogen using H⁺ in acidic solution. Balance charge using electrons. For basic solution, use OH⁻ to neutralise H⁺ and simplify water where necessary.

Applications
Redox reactions are important in batteries, corrosion, metallurgy, respiration, combustion and industrial chemical production.`
  },
  {
    id: "chm282-04",
    course: "CHM 282",
    title: "Coordination Chemistry and Complex Ions",
    description: "Ligands, coordination numbers, complex ions and coordination nomenclature.",
    type: "Premium",
    content: `COORDINATION CHEMISTRY AND COMPLEX IONS

Coordination chemistry studies compounds in which a central metal atom or ion is surrounded by molecules or ions called ligands.

Central metal ion
The central metal is commonly a transition-metal ion that accepts electron pairs from ligands.

Ligands
Ligands donate electron pairs to a central metal through coordinate bonds.

Examples
- Water: H2O.
- Ammonia: NH3.
- Chloride: Cl⁻.
- Cyanide: CN⁻.
- Ethylenediamine: a bidentate ligand.

Types of ligands
Monodentate ligands bind through one donor atom. Bidentate ligands bind through two donor atoms. Polydentate ligands can bind through several donor atoms.

Coordination number
The coordination number is the number of donor atoms directly attached to the central metal ion.

Common coordination geometries
Coordination number 2: often linear.
Coordination number 4: commonly tetrahedral or square planar.
Coordination number 6: commonly octahedral.

Complex ions
Examples include [Cu(NH3)4]²⁺ and [Fe(CN)6]³⁻.

Importance
Coordination compounds are used in analytical chemistry, catalysis, medicine, biological systems and metal extraction.

Biological examples
Haemoglobin contains an iron-containing coordination environment, while chlorophyll contains magnesium at its centre.

The properties of a coordination compound depend on the metal, its oxidation state, the ligands and the geometry of the complex.`
  },
  {
    id: "chm282-05",
    course: "CHM 282",
    title: "Transition Metals and Their Compounds",
    description: "Electronic configuration, variable oxidation states, colour and catalytic activity.",
    type: "Premium",
    content: `TRANSITION METALS AND THEIR COMPOUNDS

Transition metals are elements whose atoms or common ions have partially filled d subshells, according to the conventional definition used in inorganic chemistry.

General characteristics
Many transition metals have:
- Variable oxidation states.
- Coloured ions or compounds.
- High densities.
- High melting points.
- Good electrical and thermal conductivity.
- Ability to form coordination complexes.
- Catalytic activity.

Electronic configuration
The d orbitals play an important role in the chemical behaviour of transition metals.

Variable oxidation states
Transition metals can form ions with different oxidation states because the energies of the outer s and d electrons can be relatively close.

Colour
Many transition-metal compounds are coloured because electronic transitions can occur between energy levels. The observed colour depends on the metal ion, its oxidation state, ligand environment and geometry.

Catalytic properties
Some transition metals and their compounds act as catalysts by providing alternative reaction pathways or suitable surfaces for reactions.

Complex formation
Transition-metal ions commonly form complexes with ligands such as water, ammonia and cyanide.

Examples of uses
Iron is used in construction and steel production. Copper is widely used in electrical wiring. Nickel is used in alloys and catalysis. Platinum-group metals are used in several catalytic applications.

Importance
Transition metals are essential in industrial chemistry, materials science, electronics and biological processes.

Environmental consideration
Mining and processing metals can produce waste and pollution. Responsible extraction, recycling and waste treatment are important.`
  },

  // STA 202 — Statistics for Physical Sciences & Engineering
  {
    id: "sta202-01",
    course: "STA 202",
    title: "Introduction to Statistical Methods",
    description: "Statistical concepts, populations, samples, variables and data types.",
    type: "Free",
    content: `INTRODUCTION TO STATISTICAL METHODS

Statistics is the science of collecting, organising, analysing, interpreting and presenting data.

Branches of statistics
Descriptive statistics summarises and presents data.
Inferential statistics uses sample information to draw conclusions about a population.

Population
A population is the complete group of individuals, objects or measurements being studied.

Sample
A sample is a subset selected from a population.

Parameter and statistic
A parameter describes a population. A statistic is calculated from sample data.

Types of variables
Qualitative variables describe categories or qualities.
Quantitative variables represent numerical quantities.

Quantitative variables may be:
- Discrete: countable values, such as number of machines.
- Continuous: measurements that can take values within an interval, such as temperature or length.

Scales of measurement
Nominal: categories without natural order.
Ordinal: categories with an order.
Interval: numerical scale with equal intervals but no true zero.
Ratio: numerical scale with equal intervals and a meaningful zero.

Data collection methods
Observation, experiments, questionnaires, interviews and existing records.

Importance in physical sciences and engineering
Statistics supports experimental design, measurement analysis, quality control, process monitoring and scientific decision-making.

Good statistical practice
Use representative samples, record data accurately, select suitable methods and report limitations clearly.`
  },
  {
    id: "sta202-02",
    course: "STA 202",
    title: "Measures of Central Tendency and Dispersion",
    description: "Mean, median, mode, range, variance and standard deviation.",
    type: "Free",
    content: `MEASURES OF CENTRAL TENDENCY AND DISPERSION

Central tendency describes the centre or typical value of a dataset.

Arithmetic mean
Mean = Sum of observations / Number of observations.

Example:
For 2, 4, 6, 8:
Mean = (2 + 4 + 6 + 8)/4 = 5.

Median
The median is the middle observation after arranging the data in ascending or descending order.
For an even number of observations, it is the average of the two middle values.

Mode
The mode is the value that occurs most frequently. A dataset may have one mode, more than one mode or no repeated value.

Measures of dispersion
Dispersion describes how spread out observations are.

Range
Range = Maximum value − Minimum value.

Variance
Variance measures the average squared deviation from the mean.

Population variance:
σ² = Σ(x − μ)²/N.

Sample variance:
s² = Σ(x − x̄)²/(n − 1).

Standard deviation
Standard deviation is the square root of variance. It is expressed in the same units as the original observations.

Coefficient of variation
CV = (Standard deviation / Mean) × 100%, when the mean is appropriate for ratio-scale interpretation.

Choosing a measure
The mean uses all observations but can be influenced by extreme values. The median is more resistant to outliers. The mode is useful for identifying the most frequent category or value.

Interpretation
Two datasets can have the same mean but different levels of variability. Dispersion is therefore important when comparing measurements.`
  },
  {
    id: "sta202-03",
    course: "STA 202",
    title: "Probability Theory and Probability Distributions",
    description: "Basic probability, conditional probability, independence and common distributions.",
    type: "Premium",
    content: `PROBABILITY THEORY AND PROBABILITY DISTRIBUTIONS

Probability measures the likelihood that an event will occur. Its value ranges from 0 to 1.

Basic terms
A sample space is the set of all possible outcomes.
An event is a subset of the sample space.
An outcome is a possible result of an experiment.

Basic rules
0 ≤ P(A) ≤ 1.
P(S) = 1 for the sample space S.
P(A complement) = 1 − P(A).

Addition rule
P(A or B) = P(A) + P(B) − P(A and B).

For mutually exclusive events:
P(A or B) = P(A) + P(B).

Conditional probability
P(A|B) = P(A and B)/P(B), provided P(B) is greater than zero.

Independent events
A and B are independent when:
P(A and B) = P(A)P(B).

Random variables
A random variable assigns numerical values to outcomes of a random experiment.

Discrete distributions
A discrete random variable takes countable values. Examples include the binomial and Poisson distributions.

Continuous distributions
A continuous random variable can take values over an interval. The normal distribution is a major example.

Binomial distribution
Used for a fixed number of independent trials, each with two possible outcomes and a constant probability of success.

Poisson distribution
Often used to model counts of events occurring in a fixed interval under suitable assumptions.

Normal distribution
A continuous, symmetric, bell-shaped distribution described by its mean and standard deviation.

Applications
Probability distributions are used in reliability studies, experimental measurement, quality control and scientific modelling.`
  },
  {
    id: "sta202-04",
    course: "STA 202",
    title: "Sampling, Estimation and Confidence Intervals",
    description: "Sampling techniques, sampling distributions, point estimates and interval estimates.",
    type: "Premium",
    content: `SAMPLING, ESTIMATION AND CONFIDENCE INTERVALS

Sampling is the process of selecting observations from a population to obtain information about that population.

Probability sampling
Each population unit has a known, non-zero chance of selection.

Common methods
- Simple random sampling: units are selected randomly.
- Systematic sampling: every kth unit is selected after a random start.
- Stratified sampling: the population is divided into strata and samples are drawn from each.
- Cluster sampling: groups or clusters are selected for study.

Non-probability sampling
Selection is not based on known random probabilities. Examples include convenience and purposive sampling.

Sampling distribution
A sampling distribution describes the probability distribution of a statistic across repeated samples of the same size from the same population.

Point estimation
A point estimate is a single value used to estimate a population parameter. For example, the sample mean estimates the population mean.

Confidence interval
A confidence interval gives a range of plausible values for a population parameter under the assumptions of the method.

For a population mean with known population standard deviation under suitable conditions:
x̄ ± z(α/2) × σ/√n.

When the population standard deviation is unknown, a t-based interval is often used:
x̄ ± t(α/2, n−1) × s/√n.

Interpretation
A 95% confidence procedure has a long-run coverage rate of 95% when its assumptions are satisfied. It does not mean that a particular calculated interval has a 95% probability of containing a fixed parameter.

Sources of sampling error
Small sample size, poor sampling design, non-response and non-representative selection can reduce the reliability of conclusions.`
  },
  {
    id: "sta202-05",
    course: "STA 202",
    title: "Correlation, Regression and Statistical Testing",
    description: "Relationships between variables, regression models and hypothesis testing.",
    type: "Premium",
    content: `CORRELATION, REGRESSION AND STATISTICAL TESTING

Correlation measures the strength and direction of association between variables.

Pearson correlation coefficient
The Pearson correlation coefficient, r, ranges from −1 to +1.

r = +1 indicates perfect positive linear association.
r = −1 indicates perfect negative linear association.
r near 0 indicates little or no linear association.

Correlation does not prove causation. A relationship may be influenced by other variables or coincidence.

Regression analysis
Regression models the relationship between a response variable and one or more explanatory variables.

Simple linear regression:
y = a + bx

Where:
y = predicted response
a = intercept
b = slope
x = explanatory variable

The slope describes the expected change in the predicted response for a one-unit increase in x.

Hypothesis testing
Hypothesis testing uses sample evidence to evaluate a claim about a population.

Null hypothesis (H0)
A statement representing the baseline claim being tested.

Alternative hypothesis (H1)
A competing statement supported when the evidence is sufficiently inconsistent with H0.

Significance level
The significance level, commonly 0.05, is the chosen probability threshold for rejecting H0 when it is true.

P-value
The p-value is the probability, assuming H0 is true, of obtaining a test statistic at least as extreme as the one observed.

Decision
If p-value ≤ significance level, reject H0.
If p-value > significance level, fail to reject H0.

Errors
Type I error: rejecting a true null hypothesis.
Type II error: failing to reject a false null hypothesis.

Scientific reporting
State the hypotheses, method, assumptions, test statistic, p-value and practical interpretation. Statistical significance does not necessarily imply practical importance.`
  },

  // GST 212 — Philosophy, Logic and Human Existence
  {
    id: "gst212-01",
    course: "GST 212",
    title: "Introduction to Philosophy",
    description: "Meaning, nature, branches and importance of philosophical inquiry.",
    type: "Free",
    content: `INTRODUCTION TO PHILOSOPHY

Philosophy is the systematic and critical examination of fundamental questions about reality, knowledge, values, reasoning and human existence.

Meaning of philosophy
The word philosophy comes from Greek roots commonly translated as love of wisdom.

Nature of philosophy
Philosophy involves questioning assumptions, examining arguments, clarifying concepts and seeking rational explanations.

Major branches

Metaphysics
Studies the nature of reality and existence. It asks questions about what exists and the nature of being.

Epistemology
Studies knowledge, its sources, limits and justification.

Ethics
Examines moral values, right and wrong conduct and principles of responsible action.

Logic
Studies correct reasoning and the principles used to distinguish good arguments from poor ones.

Aesthetics
Studies beauty, art and aesthetic experience.

Political philosophy
Examines authority, justice, rights, freedom and the organisation of society.

Importance of philosophy
Philosophy develops critical thinking, encourages intellectual independence, improves argumentation and helps people examine ethical and social issues.

Philosophical questions
What can we know? What makes an action right? What is justice? What does it mean to exist?

Philosophy is not simply memorising the opinions of philosophers. It involves understanding arguments and evaluating them carefully.`
  },
  {
    id: "gst212-02",
    course: "GST 212",
    title: "Human Existence and the Meaning of Life",
    description: "Human nature, freedom, responsibility, identity and existential questions.",
    type: "Free",
    content: `HUMAN EXISTENCE AND THE MEANING OF LIFE

Human existence concerns questions about what it means to be human, how people understand themselves and how they find meaning in life.

Human nature
Philosophers have debated whether human beings are primarily rational, social, moral, spiritual or self-interested. Different philosophical traditions offer different accounts.

Personal identity
Personal identity concerns what makes an individual the same person over time. Discussions include memory, bodily continuity, consciousness and social relationships.

Freedom
Freedom concerns the ability to make choices and act without improper constraint. Philosophers debate how freedom relates to natural causes, social conditions and personal responsibility.

Responsibility
Moral responsibility involves being answerable for actions, intentions and their consequences under appropriate conditions.

Existential questions
Why do people exist? What gives life meaning? How should individuals respond to suffering, uncertainty and death?

Existentialism
Existentialist thinkers often emphasise individual choice, responsibility and the search for meaning in human life.

Human relationships
Human beings develop through relationships with family, communities and society. Cooperation, care and mutual respect are important dimensions of human existence.

Meaning and purpose
People may find meaning through relationships, education, creativity, service, work, personal values and commitments.

Key lesson
Philosophical reflection on existence encourages individuals to examine their values and take responsibility for the choices they make.`
  },
  {
    id: "gst212-03",
    course: "GST 212",
    title: "Logic, Arguments and Critical Thinking",
    description: "Premises, conclusions, deductive and inductive reasoning.",
    type: "Premium",
    content: `LOGIC, ARGUMENTS AND CRITICAL THINKING

Logic is the systematic study of valid reasoning. It helps determine whether conclusions follow appropriately from premises.

Argument
An argument is a set of statements in which one or more statements, called premises, are offered as support for another statement, called the conclusion.

Example
Premise 1: All humans are mortal.
Premise 2: Ada is human.
Conclusion: Ada is mortal.

Deductive reasoning
Deductive reasoning aims to establish a conclusion that follows necessarily from the premises.

Inductive reasoning
Inductive reasoning uses observations or evidence to support a conclusion that is probable rather than logically guaranteed.

Validity
A deductive argument is valid when it is impossible for all its premises to be true while its conclusion is false.

Soundness
A sound deductive argument is valid and has true premises.

Strength
An inductive argument is strong when its premises provide substantial support for its conclusion.

Critical thinking
Critical thinking involves examining evidence, identifying assumptions, evaluating sources and reaching reasoned judgments.

Common argument indicators
Premise indicators include because, since and given that.
Conclusion indicators include therefore, thus and consequently.

Evaluating an argument
1. Identify the conclusion.
2. Identify the premises.
3. Check whether the premises are relevant.
4. Examine whether the evidence is reliable.
5. Identify hidden assumptions.
6. Evaluate the reasoning.

Importance
Logic helps in academic writing, scientific research, public debate, professional decision-making and everyday problem-solving.`
  },
  {
    id: "gst212-04",
    course: "GST 212",
    title: "Ethics, Morality and Human Values",
    description: "Moral principles, ethical theories, duties and responsible conduct.",
    type: "Premium",
    content: `ETHICS, MORALITY AND HUMAN VALUES

Ethics is the branch of philosophy that studies moral principles and evaluates human actions.

Morality
Morality refers to beliefs, values and standards about right and wrong conduct within individuals and communities.

Values
Values are principles or qualities considered important, such as honesty, fairness, respect, compassion and responsibility.

Major ethical approaches

Utilitarianism
This approach evaluates actions by considering their consequences and the overall well-being they produce.

Deontological ethics
This approach emphasises duties, rules and principles that should guide actions, rather than judging actions only by their outcomes.

Virtue ethics
This approach focuses on developing good character traits such as courage, honesty, justice and practical wisdom.

Ethical dilemmas
An ethical dilemma occurs when competing moral considerations make it difficult to decide what should be done.

Professional ethics
Professional ethics guides conduct in workplaces and professions. It may include honesty, confidentiality, competence, fairness and accountability.

Human rights and ethics
Ethical thinking supports respect for human dignity and the fair treatment of others.

Applying ethical reasoning
1. Identify the moral issue.
2. Gather relevant facts.
3. Identify affected individuals and groups.
4. Consider duties, rights and consequences.
5. Examine possible alternatives.
6. Make a reasoned decision.
7. Review the outcome.

Importance
Ethics supports trust, responsible leadership, good citizenship and peaceful coexistence.

An ethical decision should be supported by clear reasoning rather than personal interest alone.`
  },
  {
    id: "gst212-05",
    course: "GST 212",
    title: "Major Philosophical Traditions and Social Thought",
    description: "Ancient, modern and contemporary approaches to knowledge, society and reality.",
    type: "Premium",
    content: `MAJOR PHILOSOPHICAL TRADITIONS AND SOCIAL THOUGHT

Philosophy has developed through different traditions and historical periods. These traditions provide different methods for examining reality, knowledge, society and human values.

Ancient Greek philosophy
Socrates emphasised questioning and examined moral concepts through dialogue.
Plato explored knowledge, justice and the nature of reality.
Aristotle developed systematic work in logic, ethics, politics and natural philosophy.

Rationalism
Rationalist approaches emphasise reason as an important source of knowledge.

Empiricism
Empiricist approaches emphasise experience and observation in the development of knowledge.

Existentialism
Existentialism examines freedom, responsibility, individuality and meaning in human life.

Pragmatism
Pragmatism evaluates ideas partly through their practical consequences and usefulness in experience.

African philosophy
African philosophy examines questions of knowledge, identity, community, morality and reality through African intellectual traditions and experiences.

Ubuntu and communal values
The idea commonly expressed through Ubuntu emphasises human interdependence, dignity and shared responsibility.

Social and political thought
Political philosophy examines justice, authority, equality, rights, liberty and the responsibilities of citizens and governments.

Philosophy and society
Philosophical ideas influence education, law, politics, religion, science and cultural development.

Studying philosophical traditions
Compare the questions each tradition asks, the methods it uses and the conclusions it reaches. Avoid assuming that all thinkers within a tradition hold identical views.

Key lesson
Philosophical diversity encourages dialogue and deeper understanding of human experiences and social problems.`
  },

  // COS 102 — Problem Solving
  {
    id: "cos102-01",
    course: "COS 102",
    title: "Introduction to Problem Solving",
    description: "Meaning, types, stages and approaches to solving problems.",
    type: "Free",
    content: `INTRODUCTION TO PROBLEM SOLVING

Problem solving is the process of identifying a challenge, analysing it and developing a suitable solution.

What is a problem?
A problem exists when there is a difference between a current situation and a desired outcome.

Types of problems
- Simple problems: have relatively clear requirements and solutions.
- Complex problems: involve many connected factors.
- Structured problems: have well-defined inputs, rules and expected outputs.
- Unstructured problems: have unclear requirements or several possible solutions.

Stages of problem solving
1. Identify and define the problem.
2. Gather relevant information.
3. Analyse the causes and requirements.
4. Generate possible solutions.
5. Compare alternatives.
6. Select the most appropriate solution.
7. Implement the solution.
8. Evaluate the result.

Problem analysis
A good problem definition should explain what is wrong, who is affected, what outcome is desired and what restrictions exist.

Computational problem solving
In computing, problems are often described in terms of inputs, processing and outputs.

Example
Problem: calculate the average of three test scores.
Inputs: three scores.
Processing: add the scores and divide by three.
Output: the average.

Qualities of a good solution
A solution should be correct, understandable, efficient and appropriate to the problem.

Importance
Problem-solving skills are useful in programming, science, business, engineering and everyday decisions.`
  },
  {
    id: "cos102-02",
    course: "COS 102",
    title: "Algorithms and Computational Thinking",
    description: "Algorithm design, decomposition, pattern recognition and abstraction.",
    type: "Free",
    content: `ALGORITHMS AND COMPUTATIONAL THINKING

An algorithm is a finite, ordered sequence of clear instructions designed to solve a problem or perform a task.

Characteristics of a good algorithm
- Input: accepts zero or more clearly defined inputs.
- Output: produces at least one result.
- Definiteness: each instruction is unambiguous.
- Finiteness: terminates after a finite number of steps.
- Effectiveness: each step can be carried out.

Computational thinking
Computational thinking is an approach to problem solving that uses concepts and methods commonly applied in computer science.

Four major concepts

Decomposition
Breaking a large problem into smaller, manageable parts.

Pattern recognition
Identifying similarities or repeated structures in problems.

Abstraction
Focusing on relevant information while ignoring unnecessary details.

Algorithm design
Developing a clear sequence of steps to solve the problem.

Example: preparing a student's result
1. Receive the student's scores.
2. Add the scores.
3. Divide by the number of subjects.
4. Determine the grade using the required grading scale.
5. Display the result.

Algorithm representation
Algorithms can be represented using natural language, pseudocode or flowcharts.

Efficiency
Algorithm efficiency considers resources such as execution time and memory.

Testing
An algorithm should be tested with normal, boundary and unusual inputs to identify errors.

A well-designed algorithm makes a program easier to implement, test and maintain.`
  },
  {
    id: "cos102-03",
    course: "COS 102",
    title: "Flowcharts, Pseudocode and Program Design",
    description: "Algorithm representation, standard flowchart symbols and structured program design.",
    type: "Premium",
    content: `FLOWCHARTS, PSEUDOCODE AND PROGRAM DESIGN

Flowcharts and pseudocode are tools for representing algorithms before writing program code.

Flowchart
A flowchart is a diagram showing the sequence of operations and decisions in a process.

Common symbols
- Oval: start or end.
- Rectangle: processing or calculation.
- Parallelogram: input or output.
- Diamond: decision.
- Arrow: direction of flow.

Pseudocode
Pseudocode describes an algorithm using structured statements that resemble programming instructions without following the strict syntax of a particular programming language.

Example: calculate the average of two numbers.

START
INPUT A, B
AVERAGE = (A + B) / 2
OUTPUT AVERAGE
STOP

Sequence
Instructions are executed in the order written.

Selection
Selection allows a program to choose between alternatives based on a condition. Common structures include IF, ELSE and CASE.

Iteration
Iteration repeats a set of instructions while a condition is satisfied or for a specified number of times.

Example:
FOR each student
    INPUT score
    OUTPUT score
END FOR

Structured programming
Structured programming organises a program using sequence, selection and repetition.

Modularity
A large program can be divided into smaller functions or modules. Each module should have a clear responsibility.

Benefits
Flowcharts and pseudocode improve communication, reveal logical errors early and make program development easier.

Important
Pseudocode is language-independent, while actual programming code must follow the syntax and rules of its programming language.`
  },
  {
    id: "cos102-04",
    course: "COS 102",
    title: "Programming Logic, Decisions and Loops",
    description: "Conditions, Boolean expressions, branching and repetition.",
    type: "Premium",
    content: `PROGRAMMING LOGIC, DECISIONS AND LOOPS

Programming logic determines how instructions are executed to solve a problem.

Boolean values
A Boolean expression evaluates to either true or false.

Relational operators
Common relational operators include:
- Equal to.
- Not equal to.
- Greater than.
- Less than.
- Greater than or equal to.
- Less than or equal to.

Logical operators
AND is true when both conditions are true.
OR is true when at least one condition is true.
NOT reverses a Boolean value.

Selection statements
An IF statement executes instructions when a condition is true.

Example:
IF score >= 50
    OUTPUT "Pass"
ELSE
    OUTPUT "Fail"
END IF

Nested selection
A decision can contain another decision. This is useful when several conditions must be evaluated.

Loops
Loops repeat instructions.

FOR loop
Used when the number of repetitions is known or controlled by a counting variable.

WHILE loop
Repeats while a condition remains true. The condition is tested before each iteration.

DO-WHILE loop
In languages that support it, the loop body executes at least once before the condition is checked.

Infinite loops
An infinite loop occurs when a loop never reaches its termination condition.

Loop control
A counter, condition or update statement should ensure that a loop eventually terminates when termination is intended.

Testing logic
Test conditions that are true, false and at their boundaries. Also check what happens when several conditions are combined.

Good programming practice
Use meaningful variable names, clear indentation and simple logical structures.`
  },
  {
    id: "cos102-05",
    course: "COS 102",
    title: "Testing, Debugging and Problem-Solving Techniques",
    description: "Program errors, debugging methods, test cases and solution evaluation.",
    type: "Premium",
    content: `TESTING, DEBUGGING AND PROBLEM-SOLVING TECHNIQUES

Software testing checks whether a program behaves as expected under specified conditions.

Types of programming errors

Syntax errors
These occur when code violates the language's grammatical rules.

Runtime errors
These occur while a program is running, such as attempting to divide by zero or access an invalid resource.

Logic errors
The program executes but produces an incorrect result because the underlying logic is wrong.

Debugging
Debugging is the process of identifying, analysing and correcting errors in a program.

Debugging techniques
- Read error messages carefully.
- Reproduce the problem.
- Inspect variables and program state.
- Use print statements or debugging tools.
- Test smaller sections of code.
- Correct one problem at a time.
- Run the tests again after making changes.

Test cases
A test case specifies the input, conditions and expected output used to check a program.

Types of testing
Unit testing checks individual functions or components.
Integration testing checks whether connected components work together.
System testing evaluates the complete system.
Acceptance testing checks whether the system meets user requirements.

Boundary testing
Tests values at the limits of an accepted range, including values just below and above those limits.

Example
If a program accepts scores from 0 to 100, useful tests include 0, 50, 100, -1 and 101.

Documentation
Record the problem, the steps taken to reproduce it, the correction and the results of testing.

Evaluation
A solution should be assessed for correctness, efficiency, reliability, usability and maintainability.

Key lesson
A program is not reliable merely because it runs without crashing. It must also produce correct results for the inputs it is expected to handle.`
  },

// BATCH 3 — 25 STUDY MATERIALS
// 5 courses | 2 Free + 3 Premium per course

// 1. FULOKCSC 104 — Introduction to Web Technology

{
  id: "fulokcsc104-01",
  course: "FULOKCSC 104",
  title: "Introduction to the Internet and the World Wide Web",
  description: "Understand the internet, the web and how websites are accessed.",
  type: "Free",
  content: `
INTRODUCTION TO THE INTERNET AND THE WORLD WIDE WEB

The Internet is a worldwide network of interconnected computer networks that allows people and devices to communicate and share information.

The World Wide Web (WWW) is a collection of interconnected web pages and resources accessed through the Internet.

DIFFERENCES BETWEEN THE INTERNET AND THE WEB
1. The Internet is the global network infrastructure.
2. The Web is a service that operates over the Internet.
3. Email, file transfer and online communication are other Internet services.

IMPORTANT WEB TERMS
- Website: A collection of related web pages.
- Web page: A single document displayed in a browser.
- Web browser: Software used to access websites.
- Web server: A computer or software that stores and delivers web content.
- URL: The address used to locate an online resource.
- Hyperlink: A link connecting one page or resource to another.

EXAMPLES OF WEB BROWSERS
Google Chrome, Mozilla Firefox, Microsoft Edge, Safari and Opera.

USES OF THE INTERNET
- Education and research.
- Communication.
- Online banking and commerce.
- Entertainment.
- Information sharing.

SUMMARY
The Internet provides the network infrastructure, while the World Wide Web provides access to linked information and resources through browsers.
`
},
{
  id: "fulokcsc104-02",
  course: "FULOKCSC 104",
  title: "Web Browsers, Search Engines and URLs",
  description: "Learn how browsers, search engines and web addresses work.",
  type: "Free",
  content: `
WEB BROWSERS

A web browser is an application that retrieves, displays and allows users to interact with web pages.

Examples include Chrome, Firefox, Edge, Safari and Opera.

FUNCTIONS OF A BROWSER
1. Opens websites.
2. Displays text, images, audio and video.
3. Stores bookmarks.
4. Maintains browsing history.
5. Downloads files.
6. Supports multiple tabs.

SEARCH ENGINES

A search engine is an online service that helps users find information on the Web.

Examples include Google, Bing and DuckDuckGo.

HOW TO SEARCH EFFECTIVELY
- Use clear keywords.
- Put exact phrases in quotation marks.
- Avoid unnecessary words.
- Compare information from reliable sources.
- Check the publication date where relevant.

UNIFORM RESOURCE LOCATOR (URL)

A URL is the address of a resource on the Internet.

Example:
https://www.example.com/about

A URL may contain:
- Protocol: https
- Domain name: example.com
- Path: /about

HTTP AND HTTPS
HTTP is a protocol used for transferring web information. HTTPS adds encryption to help protect communication between a browser and a website.

SUMMARY
Browsers display web content, search engines help locate information, and URLs identify the locations of online resources.
`
},
{
  id: "fulokcsc104-03",
  course: "FULOKCSC 104",
  title: "How Websites Work: Clients, Servers and HTTP",
  description: "Explore the relationship between clients, servers and web communication.",
  type: "Premium",
  content: `
HOW WEBSITES WORK

Websites operate through communication between clients and servers.

THE CLIENT
A client is a device or application that requests information from a server. A web browser is a common example.

THE SERVER
A web server receives requests, processes them and sends appropriate responses.

BASIC REQUEST-RESPONSE PROCESS
1. A user enters a website address.
2. The browser identifies the server associated with the domain.
3. The browser sends an HTTP or HTTPS request.
4. The server processes the request.
5. The server sends a response.
6. The browser displays the returned content.

HTTP METHODS
- GET: Requests information.
- POST: Sends information to a server.
- PUT: Updates or replaces a resource.
- DELETE: Requests removal of a resource.

HTTP STATUS CODES
- 200: Request successful.
- 301: Resource permanently redirected.
- 400: Bad request.
- 401: Authentication required or failed.
- 403: Access forbidden.
- 404: Resource not found.
- 500: Internal server error.

STATIC AND DYNAMIC WEBSITES

A static website generally delivers fixed content that changes only when its files are updated.

A dynamic website can generate or modify content based on user actions, stored information or server-side processing.

SUMMARY
A website works through requests and responses between clients and servers. HTTP and HTTPS provide the communication rules used in this process.
`
},
{
  id: "fulokcsc104-04",
  course: "FULOKCSC 104",
  title: "HTML Fundamentals and Document Structure",
  description: "Study the structure of HTML documents and common HTML elements.",
  type: "Premium",
  content: `
HTML FUNDAMENTALS

HTML means HyperText Markup Language. It is the standard markup language used to structure content on web pages.

HTML ELEMENTS

An HTML element commonly consists of an opening tag, content and a closing tag.

Example:
<p>This is a paragraph.</p>

BASIC HTML DOCUMENT

<!DOCTYPE html>
<html>
<head>
  <title>My First Page</title>
</head>
<body>
  <h1>Welcome</h1>
  <p>This is my first webpage.</p>
</body>
</html>

IMPORTANT HTML TAGS
- <html>: Root element.
- <head>: Contains document information.
- <title>: Defines the page title.
- <body>: Contains visible page content.
- <h1> to <h6>: Heading elements.
- <p>: Paragraph.
- <a>: Hyperlink.
- <img>: Image.
- <ul>: Unordered list.
- <ol>: Ordered list.
- <li>: List item.
- <table>: Table.
- <form>: Form.

HTML ATTRIBUTES

Attributes provide additional information about HTML elements.

Example:
<a href="https://example.com">Visit website</a>

The href attribute specifies the destination of the link.

HTML FORMS

Forms collect user information.

Common form elements include:
- <input>
- <label>
- <textarea>
- <select>
- <button>

SUMMARY
HTML structures web content using elements and attributes. It provides the foundation upon which CSS and JavaScript can build.
`
},
{
  id: "fulokcsc104-05",
  course: "FULOKCSC 104",
  title: "Web Development, Security and Website Hosting",
  description: "Understand website development stages, security and deployment.",
  type: "Premium",
  content: `
WEB DEVELOPMENT

Web development involves creating, maintaining and improving websites and web applications.

THREE IMPORTANT TECHNOLOGIES

1. HTML
HTML provides the structure of a web page.

2. CSS
CSS controls presentation, including colours, spacing, fonts and layout.

3. JAVASCRIPT
JavaScript adds interactivity and dynamic behaviour to web pages.

TYPES OF WEB DEVELOPMENT
- Front-end development: Focuses on the parts users see and interact with.
- Back-end development: Handles server-side operations, databases and application logic.
- Full-stack development: Combines front-end and back-end development.

WEBSITE HOSTING

Web hosting is a service that makes website files accessible through the Internet.

A domain name is the human-readable address of a website.

Examples of domain extensions include .com, .org, .edu and .ng.

BASIC WEBSITE SECURITY
- Use HTTPS.
- Use strong passwords.
- Keep software updated.
- Validate user input.
- Protect sensitive information.
- Back up website data.
- Use appropriate access controls.

WEBSITE DEVELOPMENT STAGES
1. Identify the website's purpose.
2. Gather requirements.
3. Plan the structure and design.
4. Develop the website.
5. Test its functionality.
6. Deploy or publish it.
7. Maintain and update it.

SUMMARY
Successful web development combines structure, design, programming, testing, hosting and security.
`
},

// 2. FULOKCSC 106 — PC Upgrade and Basic Hardware Maintenance

{
  id: "fulokcsc106-01",
  course: "FULOKCSC 106",
  title: "Introduction to Computer Hardware",
  description: "Identify the major hardware components of a computer system.",
  type: "Free",
  content: `
INTRODUCTION TO COMPUTER HARDWARE

Computer hardware refers to the physical parts of a computer that can be seen and touched.

MAJOR HARDWARE COMPONENTS

1. Central Processing Unit (CPU)
The CPU executes instructions and performs calculations. It is commonly called the brain of the computer.

2. Motherboard
The motherboard is the main circuit board that connects major computer components.

3. Random Access Memory (RAM)
RAM temporarily stores data and instructions currently being used by the computer.

4. Storage Devices
Storage devices retain data even when the computer is switched off.

Examples include hard disk drives (HDDs) and solid-state drives (SSDs).

5. Power Supply Unit (PSU)
The PSU converts electrical power into suitable forms for computer components.

6. Monitor
The monitor displays visual output.

7. Keyboard and Mouse
These are common input devices.

TYPES OF COMPUTER HARDWARE
- Input devices.
- Output devices.
- Processing devices.
- Storage devices.
- Communication devices.

HARDWARE AND SOFTWARE

Hardware refers to physical computer components, while software refers to the programs and instructions that tell the computer what to do.

SUMMARY
A computer system depends on hardware components working together to receive, process, store and present information.
`
},
{
  id: "fulokcsc106-02",
  course: "FULOKCSC 106",
  title: "Computer Maintenance Tools and Safety",
  description: "Learn basic maintenance practices and safe computer handling.",
  type: "Free",
  content: `
COMPUTER MAINTENANCE

Computer maintenance involves activities performed to keep a computer system functioning properly.

TYPES OF MAINTENANCE

1. Preventive maintenance
Actions taken to reduce the possibility of faults.

2. Corrective maintenance
Actions taken to repair an existing problem.

3. Predictive maintenance
Monitoring equipment to identify signs of possible future failure.

BASIC MAINTENANCE TOOLS
- Screwdrivers.
- Anti-static wrist strap.
- Compressed air.
- Soft cleaning cloth.
- Cable ties.
- Appropriate cleaning materials.

SAFETY PRECAUTIONS
1. Shut down the computer before internal maintenance.
2. Disconnect the power supply.
3. Avoid working in wet conditions.
4. Use an anti-static wrist strap where appropriate.
5. Handle components carefully.
6. Keep liquids away from electronic equipment.
7. Avoid forcing components into slots.

CLEANING PRACTICES
- Keep ventilation openings free from dust.
- Clean external surfaces with suitable materials.
- Keep keyboards and monitors clean.
- Ensure fans and cooling systems are not obstructed.

WHY MAINTENANCE IS IMPORTANT
- Improves reliability.
- Reduces unexpected breakdowns.
- Helps prevent overheating.
- Extends equipment lifespan.
- Supports better performance.

SUMMARY
Proper maintenance requires suitable tools, careful handling and consistent safety practices.
`
},
{
  id: "fulokcsc106-03",
  course: "FULOKCSC 106",
  title: "RAM, Storage and Processor Upgrades",
  description: "Understand common computer upgrades and compatibility.",
  type: "Premium",
  content: `
COMPUTER UPGRADING

A computer upgrade involves replacing or adding components to improve performance, capacity or functionality.

RAM UPGRADE

RAM provides temporary working space for active programs and data.

Increasing RAM may improve multitasking when the computer previously had insufficient memory.

RAM CONSIDERATIONS
- Memory generation, such as DDR4 or DDR5.
- Supported memory capacity.
- Motherboard compatibility.
- Memory speed.
- Number of available slots.

STORAGE UPGRADE

An HDD stores data using rotating magnetic disks. An SSD uses flash memory and generally provides faster access to stored information.

ADVANTAGES OF SSDs
- Faster boot times.
- Faster application loading.
- No moving mechanical parts.
- Often lower power consumption.

PROCESSOR UPGRADE

The CPU performs program instructions and calculations.

Before upgrading a processor, check:
- CPU socket compatibility.
- Motherboard support.
- BIOS compatibility.
- Cooling requirements.
- Power requirements.

UPGRADE PLANNING
1. Identify the performance problem.
2. Check the existing hardware specifications.
3. Confirm compatibility.
4. Back up important data.
5. Install the component correctly.
6. Test system stability.

IMPORTANT
Not every computer supports every RAM module, processor or storage device. Always consult manufacturer specifications before purchasing components.

SUMMARY
RAM, storage and processor upgrades can improve a computer, but compatibility must be confirmed before installation.
`
},
{
  id: "fulokcsc106-04",
  course: "FULOKCSC 106",
  title: "Installing and Configuring Computer Components",
  description: "Study the basic procedures for installing internal computer components.",
  type: "Premium",
  content: `
INSTALLING COMPUTER COMPONENTS

Installing hardware requires preparation, compatibility checks and careful handling.

PREPARATION
- Shut down the computer.
- Disconnect the power cable.
- Work on a clean, dry surface.
- Use appropriate anti-static precautions.
- Read the component manufacturer's instructions.

INSTALLING RAM
1. Confirm the correct memory type.
2. Locate the RAM slots.
3. Open the retaining clips where applicable.
4. Align the notch on the module with the slot.
5. Insert the module evenly.
6. Confirm that it is properly seated.

INSTALLING AN SSD
1. Confirm the correct SSD type and interface.
2. Locate the appropriate drive connector or mounting position.
3. Insert the drive carefully.
4. Secure it using the appropriate mounting method.
5. Reconnect the required cables where applicable.

INSTALLING A GRAPHICS CARD

A graphics card is installed in a compatible expansion slot, commonly a PCI Express slot.

Check physical clearance, power requirements and motherboard compatibility before installation.

AFTER INSTALLATION
- Reconnect power.
- Start the computer.
- Confirm that the component is detected.
- Check system information.
- Install required drivers.
- Run appropriate tests.

BIOS/UEFI

BIOS or UEFI firmware initializes hardware during startup and helps the system begin the operating system loading process.

SUMMARY
Correct installation requires component compatibility, careful handling and verification after installation.
`
},
{
  id: "fulokcsc106-05",
  course: "FULOKCSC 106",
  title: "Computer Troubleshooting and Preventive Maintenance",
  description: "Learn systematic fault diagnosis and preventive maintenance.",
  type: "Premium",
  content: `
COMPUTER TROUBLESHOOTING

Troubleshooting is the systematic process of identifying and resolving computer problems.

COMMON COMPUTER PROBLEMS

1. Computer fails to power on.
Possible causes include a disconnected power cable, faulty power supply or damaged power button.

2. Computer becomes unusually slow.
Possible causes include insufficient RAM, limited storage space, excessive background programs or malware.

3. Computer overheats.
Possible causes include blocked ventilation, dust accumulation or cooling-system problems.

4. No display.
Possible causes include monitor connection problems, display settings or graphics hardware faults.

5. Computer cannot connect to the Internet.
Possible causes include network configuration, router problems or faulty network equipment.

TROUBLESHOOTING PROCESS
1. Identify the problem.
2. Gather information about the symptoms.
3. Check simple and obvious causes.
4. Identify possible causes.
5. Test one solution at a time.
6. Confirm that the problem is resolved.
7. Document the repair.

PREVENTIVE MAINTENANCE CHECKLIST
- Keep the operating system updated.
- Use appropriate security software.
- Remove unnecessary files.
- Maintain sufficient storage space.
- Back up important information.
- Keep the computer ventilated.
- Inspect cables and connections.
- Clean the computer appropriately.

DATA BACKUP

A backup is a separate copy of important data kept for recovery in case the original data is lost or damaged.

SUMMARY
Effective troubleshooting follows a logical process, while preventive maintenance reduces the likelihood of future failures.
`
},

// 3. FULOKENT 102 — Introduction to Entrepreneurship

{
  id: "fulokent102-01",
  course: "FULOKENT 102",
  title: "Meaning, Nature and Importance of Entrepreneurship",
  description: "Understand entrepreneurship and its contribution to society.",
  type: "Free",
  content: `
INTRODUCTION TO ENTREPRENEURSHIP

Entrepreneurship is the process of identifying business opportunities, organizing resources and establishing an enterprise to provide goods or services.

WHO IS AN ENTREPRENEUR?

An entrepreneur is an individual who identifies an opportunity and organizes resources to establish or operate a business while accepting the risks involved.

CHARACTERISTICS OF ENTREPRENEURS
- Creativity.
- Innovation.
- Initiative.
- Self-confidence.
- Decision-making ability.
- Persistence.
- Willingness to take calculated risks.
- Leadership.

IMPORTANCE OF ENTREPRENEURSHIP
1. Creates employment opportunities.
2. Encourages innovation.
3. Promotes economic growth.
4. Improves the standard of living.
5. Encourages competition.
6. Supports local production.
7. Generates income and wealth.

ENTREPRENEURSHIP AND SELF-EMPLOYMENT

Self-employment means working for oneself rather than being employed by another person.

Entrepreneurship may involve self-employment, but it also includes organizing and growing business activities that may employ other people.

COMMON BUSINESS EXAMPLES
- Retail shops.
- Agricultural businesses.
- Fashion and tailoring.
- Food processing.
- Information technology services.
- Transportation services.

SUMMARY
Entrepreneurship involves opportunity identification, resource organization, innovation and risk-taking to create economic and social value.
`
},
{
  id: "fulokent102-02",
  course: "FULOKENT 102",
  title: "Business Opportunities and Entrepreneurial Ideas",
  description: "Learn how to identify business opportunities and develop ideas.",
  type: "Free",
  content: `
BUSINESS OPPORTUNITIES

A business opportunity is a favourable situation that allows an individual or organization to provide a product or service that customers need.

BUSINESS IDEAS

A business idea is a proposed concept for a product, service or business activity.

SOURCES OF BUSINESS IDEAS
- Personal skills and experience.
- Customer complaints.
- Community needs.
- Market research.
- Technological developments.
- Changes in consumer behaviour.
- Unmet demand.
- Local resources.

IDENTIFYING CUSTOMER NEEDS

An entrepreneur should understand:
1. Who the potential customers are.
2. What problem they experience.
3. What solution they need.
4. How much they may be willing to pay.
5. Who else provides similar products or services.

MARKET RESEARCH

Market research involves collecting and analysing information about customers, competitors and market conditions.

METHODS INCLUDE
- Questionnaires.
- Interviews.
- Observation.
- Focus group discussions.
- Online research.

QUALITIES OF A GOOD BUSINESS IDEA
- It solves a real problem.
- There is a potential market.
- It can be implemented with available resources.
- It has a realistic income potential.
- It can be improved or expanded.

SUMMARY
Good business opportunities are identified by studying customer needs, market gaps, available resources and changing conditions.
`
},
{
  id: "fulokent102-03",
  course: "FULOKENT 102",
  title: "Business Planning and Feasibility Studies",
  description: "Understand how to assess and plan a proposed business.",
  type: "Premium",
  content: `
BUSINESS PLANNING

A business plan is a written document describing a business, its objectives, strategies, operations and financial expectations.

IMPORTANCE OF A BUSINESS PLAN
- Provides direction.
- Helps identify possible risks.
- Supports financial planning.
- Helps communicate the business idea.
- Assists in attracting investors or lenders.
- Provides a basis for measuring performance.

MAJOR COMPONENTS OF A BUSINESS PLAN

1. Executive summary: A brief overview of the business.
2. Business description: Explains the business and its purpose.
3. Market analysis: Examines customers, competitors and demand.
4. Marketing plan: Explains how products or services will reach customers.
5. Operational plan: Describes daily business activities.
6. Management plan: Identifies roles and responsibilities.
7. Financial plan: Presents costs, revenue estimates and funding needs.

FEASIBILITY STUDY

A feasibility study examines whether a proposed business can realistically be established and operated.

TYPES OF FEASIBILITY
- Market feasibility: Is there sufficient demand?
- Technical feasibility: Can the product or service be delivered?
- Financial feasibility: Can the business meet its costs?
- Operational feasibility: Can the business operate effectively?
- Legal feasibility: Can it comply with relevant laws and regulations?

BREAK-EVEN ANALYSIS

The break-even point is the level of sales at which total revenue equals total costs.

Break-even quantity:

Fixed Costs / (Selling Price per Unit - Variable Cost per Unit)

SUMMARY
A business plan provides a roadmap, while a feasibility study helps determine whether the proposed business is practical and sustainable.
`
},
{
  id: "fulokent102-04",
  course: "FULOKENT 102",
  title: "Sources of Business Finance and Financial Management",
  description: "Explore business funding sources, budgeting and financial records.",
  type: "Premium",
  content: `
BUSINESS FINANCE

Business finance refers to the money required to establish, operate and expand a business.

SOURCES OF BUSINESS FINANCE

1. Personal savings
Money provided by the entrepreneur.

2. Family and friends
Financial support from personal relationships.

3. Bank loans
Borrowed funds that must be repaid according to agreed terms.

4. Cooperative societies
Members may access financial support through cooperative arrangements.

5. Investors
Individuals or organizations that provide capital in exchange for an agreed return or ownership interest.

6. Retained earnings
Profit kept in the business for future use.

7. Grants
Funds provided for specific purposes, usually subject to eligibility conditions.

FINANCIAL MANAGEMENT

Financial management involves planning, organizing and controlling the financial resources of a business.

IMPORTANT FINANCIAL RECORDS
- Sales records.
- Purchase records.
- Cash book.
- Receipts.
- Invoices.
- Payroll records.
- Bank statements.

BUDGETING

A budget is a financial plan showing expected income and expenditure over a specified period.

CASH FLOW

Cash flow refers to the movement of money into and out of a business.

Positive cash flow occurs when cash inflows exceed cash outflows during a period.

WORKING CAPITAL

Working capital is commonly calculated as:

Current Assets - Current Liabilities

IMPORTANCE OF FINANCIAL MANAGEMENT
- Controls expenditure.
- Supports planning.
- Helps monitor profitability.
- Improves cash management.
- Supports business growth.

SUMMARY
A business needs appropriate funding and effective financial management to remain operational and achieve its objectives.
`
},
{
  id: "fulokent102-05",
  course: "FULOKENT 102",
  title: "Marketing, Customer Relations and Business Growth",
  description: "Study marketing strategies, customer satisfaction and business expansion.",
  type: "Premium",
  content: `
MARKETING

Marketing involves identifying customer needs and developing, communicating and delivering products or services that satisfy those needs.

THE MARKETING MIX: 4Ps

1. Product
The good or service offered to customers.

2. Price
The amount customers pay.

3. Place
The channels and locations through which the product is made available.

4. Promotion
Activities used to inform and persuade customers.

CUSTOMER RELATIONS

Customer relations refers to the way a business interacts with customers before, during and after a transaction.

WAYS TO IMPROVE CUSTOMER RELATIONS
- Treat customers respectfully.
- Respond to complaints promptly.
- Provide accurate product information.
- Deliver products or services as promised.
- Ask for feedback.
- Maintain consistent service quality.

BRANDING

Branding involves creating an identity that distinguishes a business or its products from competitors.

Examples of brand elements include:
- Business name.
- Logo.
- Colours.
- Packaging.
- Brand message.

DIGITAL MARKETING

Digital marketing uses online channels to promote products and services.

Examples include:
- Social media marketing.
- Email marketing.
- Search engine marketing.
- Content marketing.
- Business websites.

BUSINESS GROWTH STRATEGIES
- Introducing new products.
- Entering new markets.
- Improving product quality.
- Increasing production capacity.
- Building partnerships.
- Strengthening customer loyalty.

BUSINESS ETHICS

Business ethics refers to moral principles guiding business decisions and conduct.

Examples include honesty, fairness, transparency and respect for customers.

SUMMARY
Effective marketing and good customer relations help businesses attract customers, build trust and achieve sustainable growth.
`
},

// 4. GST 112 — Nigeria People and Culture

{
  id: "gst112-01",
  course: "GST 112",
  title: "Introduction to Nigerian People and Culture",
  description: "Understand the meaning of culture and the diversity of Nigerian society.",
  type: "Free",
  content: `
INTRODUCTION TO NIGERIAN PEOPLE AND CULTURE

Nigeria is a country in West Africa with a diverse population and many ethnic groups, languages, traditions and cultural practices.

MEANING OF CULTURE

Culture refers to the shared beliefs, values, customs, traditions, knowledge and ways of life of a group of people.

ELEMENTS OF CULTURE
- Language.
- Religion.
- Food.
- Dressing.
- Music and dance.
- Marriage practices.
- Festivals.
- Family structure.
- Traditional institutions.

NIGERIA'S ETHNIC DIVERSITY

Nigeria has many ethnic communities. Some of the major groups include:
- Hausa.
- Yoruba.
- Igbo.
- Edo.
- Fulani.
- Ijaw.
- Kanuri.
- Tiv.
- Ibibio.
- Nupe.

LANGUAGE

Language is an important means of communication and cultural transmission.

English is Nigeria's official language, while many indigenous languages are spoken across the country.

CULTURAL DIVERSITY

Cultural diversity refers to the existence of different cultural groups and practices within a society.

IMPORTANCE OF CULTURE
1. Provides a sense of identity.
2. Preserves history and traditions.
3. Promotes social relationships.
4. Guides behaviour.
5. Transmits knowledge between generations.

SUMMARY
Nigeria's cultural identity is shaped by its many ethnic groups, languages, traditions and shared national experiences.
`
},
{
  id: "gst112-02",
  course: "GST 112",
  title: "Nigerian Traditional Institutions and Social Values",
  description: "Learn about traditional leadership, family structures and Nigerian values.",
  type: "Free",
  content: `
TRADITIONAL INSTITUTIONS

Traditional institutions are established cultural and leadership structures that help organize communities and preserve customs.

EXAMPLES
- Traditional rulers.
- Councils of elders.
- Age-grade associations.
- Traditional religious institutions.
- Community associations.

TRADITIONAL LEADERSHIP

Traditional rulers may perform roles such as:
- Promoting peace.
- Settling certain community disputes.
- Preserving customs.
- Representing their communities.
- Supporting community development.

THE FAMILY

The family is a basic social institution responsible for care, socialization and the transmission of values.

TYPES OF FAMILY
1. Nuclear family: Commonly consists of parents and their children.
2. Extended family: Includes wider relations such as grandparents, uncles, aunts and cousins.

IMPORTANT SOCIAL VALUES
- Respect.
- Honesty.
- Responsibility.
- Cooperation.
- Hospitality.
- Tolerance.
- Hard work.
- Community spirit.

SOCIALIZATION

Socialization is the process through which individuals learn the norms, values and expected behaviours of their society.

AGENTS OF SOCIALIZATION
- Family.
- School.
- Religious institutions.
- Peer groups.
- Mass media.
- Community.

SUMMARY
Traditional institutions and family structures contribute to leadership, social organization and the preservation of Nigerian cultural values.
`
},
{
  id: "gst112-03",
  course: "GST 112",
  title: "Nigerian Languages, Religion and Cultural Festivals",
  description: "Examine the roles of language, religion and festivals in Nigerian culture.",
  type: "Premium",
  content: `
LANGUAGES IN NIGERIA

Nigeria is linguistically diverse, with many indigenous languages spoken across its regions.

Major Nigerian languages include Hausa, Yoruba and Igbo, alongside numerous other languages.

IMPORTANCE OF INDIGENOUS LANGUAGES
- Preserve cultural identity.
- Transmit traditional knowledge.
- Support communication.
- Preserve oral history and literature.

RELIGION IN NIGERIA

Religion influences the beliefs, practices and social lives of many Nigerians.

Major religious traditions in Nigeria include Islam, Christianity and African traditional religions.

RELIGIOUS TOLERANCE

Religious tolerance means respecting the right of people to hold and practise different religious beliefs, within the law.

CULTURAL FESTIVALS

Festivals are organized events that celebrate history, beliefs, harvests, achievements or community identity.

Examples of Nigerian cultural festivals include:
- Osun-Osogbo Festival.
- Argungu Fishing Festival.
- Durbar Festival.
- New Yam Festival.
- Eyo Festival.
- Ofala Festival.

IMPORTANCE OF FESTIVALS
1. Preserve cultural heritage.
2. Encourage tourism.
3. Promote community unity.
4. Provide opportunities for cultural education.
5. Support local economic activities.

CULTURAL CHANGE

Culture changes through education, technology, migration, trade, religion and interaction with other societies.

SUMMARY
Languages, religious traditions and festivals are important parts of Nigeria's cultural identity and social life.
`
},
{
  id: "gst112-04",
  course: "GST 112",
  title: "Marriage, Kinship and Traditional Social Practices",
  description: "Study marriage systems, kinship relationships and social customs.",
  type: "Premium",
  content: `
MARRIAGE IN NIGERIAN SOCIETY

Marriage is a socially recognized union between individuals. Its forms and practices differ across Nigerian communities.

MARRIAGE SYSTEMS

1. Traditional marriage
A marriage conducted according to the customs and accepted practices of a community.

2. Civil marriage
A marriage conducted under applicable civil law.

3. Religious marriage
A marriage conducted according to the rules and practices of a religious tradition.

KINSHIP

Kinship refers to relationships between people through blood, marriage or other socially recognized connections.

TYPES OF KINSHIP
- Consanguineal kinship: Relationships based on blood ties.
- Affinal kinship: Relationships established through marriage.

KINSHIP TERMS

Examples include father, mother, sibling, uncle, aunt, cousin, grandparent and in-law.

TRADITIONAL SOCIAL PRACTICES

Social practices may include naming ceremonies, marriage ceremonies, burial customs, initiation practices and community festivals.

CUSTOMS AND NORMS

A custom is an established practice of a community.

A social norm is an accepted standard of behaviour that guides members of a society.

FACTORS INFLUENCING CHANGE
- Education.
- Urbanization.
- Religion.
- Technology.
- Legislation.
- Contact with other cultures.

RESPECT FOR HUMAN RIGHTS

Cultural practices should be understood within the framework of human dignity, equality and applicable laws.

SUMMARY
Marriage, kinship and social customs help shape family relationships and community organization in Nigeria.
`
},
{
  id: "gst112-05",
  course: "GST 112",
  title: "National Identity, Unity and Cultural Integration",
  description: "Explore Nigerian national identity, unity and the management of diversity.",
  type: "Premium",
  content: `
NATIONAL IDENTITY

National identity refers to the shared sense of belonging and connection among people who identify with the same country.

ELEMENTS OF NIGERIAN NATIONAL IDENTITY
- National flag.
- National anthem.
- Coat of arms.
- National pledge.
- Constitution.
- National currency.
- Shared national history.

CULTURAL INTEGRATION

Cultural integration is the process through which different cultural groups interact and participate in shared social activities while retaining aspects of their identities.

NATIONAL UNITY

National unity refers to the sense of togetherness and common purpose among citizens.

IMPORTANCE OF NATIONAL UNITY
1. Promotes peace and stability.
2. Encourages cooperation.
3. Supports economic development.
4. Strengthens national institutions.
5. Reduces discrimination and division.

CHALLENGES TO NATIONAL UNITY
- Ethnic prejudice.
- Religious intolerance.
- Discrimination.
- Economic inequality.
- Political conflict.
- Misinformation.
- Social exclusion.

WAYS TO PROMOTE UNITY
- Respect for cultural differences.
- Equal treatment under the law.
- Civic education.
- Dialogue and peaceful conflict resolution.
- Fair distribution of opportunities.
- Inter-ethnic cooperation.
- Responsible leadership.

CITIZENSHIP AND RESPONSIBILITY

Citizens can contribute to national development by obeying laws, respecting others, participating peacefully in civic activities and protecting public property.

SUMMARY
Nigeria's diversity can be a source of strength when citizens promote tolerance, equality, cooperation and shared national responsibility.
`
},

// 5. MTH 102 — Elementary Mathematics II (Calculus)

{
  id: "mth102-01",
  course: "MTH 102",
  title: "Introduction to Functions and Limits",
  description: "Understand functions, their notation and the concept of limits.",
  type: "Free",
  content: `
INTRODUCTION TO FUNCTIONS

A function is a mathematical relationship that assigns exactly one output to each input in its domain.

FUNCTION NOTATION

If a function is represented by f, then f(x) represents the output when the input is x.

Example:

f(x) = 2x + 3

When x = 2:

f(2) = 2(2) + 3 = 7

DOMAIN AND RANGE

The domain is the set of allowed input values.

The range is the set of output values produced by the function.

TYPES OF FUNCTIONS
- Linear functions.
- Quadratic functions.
- Polynomial functions.
- Rational functions.
- Exponential functions.
- Trigonometric functions.

INTRODUCTION TO LIMITS

A limit describes the value that a function approaches as its input approaches a particular number.

Notation:

lim f(x) as x approaches a

Example:

lim (x + 3) as x approaches 2 = 5

For a continuous polynomial function, direct substitution can often be used to evaluate the limit.

WHY LIMITS ARE IMPORTANT
Limits form the foundation of differential and integral calculus.

SUMMARY
Functions describe mathematical relationships, while limits describe the behaviour of functions near particular input values.
`
},
{
  id: "mth102-02",
  course: "MTH 102",
  title: "Differentiation: Basic Rules and Applications",
  description: "Learn the meaning of derivatives and basic differentiation rules.",
  type: "Free",
  content: `
INTRODUCTION TO DIFFERENTIATION

Differentiation is a process in calculus used to determine the derivative of a function.

The derivative measures the instantaneous rate of change of a function with respect to its variable.

NOTATION

The derivative of y with respect to x may be written as:

dy/dx

or

f'(x)

BASIC DIFFERENTIATION RULES

1. Constant rule

If y = c, then dy/dx = 0.

2. Power rule

If y = x^n, then:

dy/dx = nx^(n-1)

3. Constant multiple rule

If y = c f(x), then:

dy/dx = c f'(x)

4. Sum rule

The derivative of a sum is the sum of the derivatives.

WORKED EXAMPLES

Example 1:

y = x^3

dy/dx = 3x^2

Example 2:

y = 5x^2 + 4x - 7

dy/dx = 10x + 4

APPLICATIONS OF DIFFERENTIATION
- Finding gradients of curves.
- Determining velocity from displacement.
- Determining acceleration from velocity.
- Solving optimization problems.
- Studying rates of change.

SUMMARY
Differentiation provides a method for measuring how a mathematical quantity changes with respect to another.
`
},
{
  id: "mth102-03",
  course: "MTH 102",
  title: "Advanced Differentiation Rules",
  description: "Study the product, quotient and chain rules with worked examples.",
  type: "Premium",
  content: `
ADVANCED DIFFERENTIATION

Some functions require special differentiation rules.

1. PRODUCT RULE

For y = uv:

dy/dx = u(dv/dx) + v(du/dx)

Example:

y = x^2 sin x

Let u = x^2 and v = sin x.

dy/dx = x^2 cos x + 2x sin x

2. QUOTIENT RULE

For y = u/v:

dy/dx = [v(du/dx) - u(dv/dx)] / v^2

where v is not zero.

3. CHAIN RULE

The chain rule is used to differentiate composite functions.

If y = f(g(x)), then:

dy/dx = f'(g(x))g'(x)

Example:

y = (3x + 2)^4

dy/dx = 4(3x + 2)^3 × 3

dy/dx = 12(3x + 2)^3

TRIGONOMETRIC DERIVATIVES

d/dx(sin x) = cos x

d/dx(cos x) = -sin x

d/dx(tan x) = sec^2 x

IMPLICIT DIFFERENTIATION

Implicit differentiation is used when a relationship between x and y is not expressed with y alone on one side.

Example:

x^2 + y^2 = 25

Differentiating with respect to x:

2x + 2y(dy/dx) = 0

Therefore:

dy/dx = -x/y

SUMMARY
The product, quotient and chain rules extend differentiation to more complex functions. Implicit differentiation handles relationships involving multiple variables.
`
},
{
  id: "mth102-04",
  course: "MTH 102",
  title: "Integration: Basic Rules and Techniques",
  description: "Understand integration as the reverse process of differentiation.",
  type: "Premium",
  content: `
INTRODUCTION TO INTEGRATION

Integration is a major branch of calculus concerned with finding antiderivatives and evaluating accumulated quantities.

Integration is closely related to differentiation and is often described as its reverse process.

INDEFINITE INTEGRAL

The indefinite integral of f(x) is written as:

∫ f(x) dx

The result includes a constant of integration, C.

BASIC POWER RULE

For n not equal to -1:

∫ x^n dx = x^(n+1)/(n+1) + C

WORKED EXAMPLES

Example 1:

∫ x^2 dx

= x^3/3 + C

Example 2:

∫ 6x dx

= 3x^2 + C

Example 3:

∫ (3x^2 + 4) dx

= x^3 + 4x + C

IMPORTANT INTEGRALS

∫ cos x dx = sin x + C

∫ sin x dx = -cos x + C

∫ e^x dx = e^x + C

DEFINITE INTEGRALS

A definite integral has specified lower and upper limits.

∫ from a to b f(x) dx = F(b) - F(a)

where F is an antiderivative of f.

APPLICATIONS OF INTEGRATION
- Finding areas under curves.
- Calculating accumulated quantities.
- Determining displacement from velocity.
- Applications in physics and engineering.

SUMMARY
Integration is used to find antiderivatives and calculate accumulated quantities over intervals.
`
},
{
  id: "mth102-05",
  course: "MTH 102",
  title: "Applications of Calculus and Optimization",
  description: "Explore maxima, minima, curve analysis and practical calculus applications.",
  type: "Premium",
  content: `
APPLICATIONS OF CALCULUS

Calculus is used in mathematics, engineering, economics, physics and other disciplines to study changing quantities.

MAXIMUM AND MINIMUM VALUES

A maximum is a value greater than or equal to nearby values in a specified region.

A minimum is a value less than or equal to nearby values in a specified region.

STATIONARY POINTS

A stationary point occurs where the first derivative is zero or does not exist.

For a differentiable function:

f'(x) = 0

is used to locate possible stationary points.

SECOND DERIVATIVE TEST

If f'(c) = 0:

- If f''(c) is positive, the point is a local minimum.
- If f''(c) is negative, the point is a local maximum.
- If f''(c) is zero, the test is inconclusive.

WORKED EXAMPLE

Let:

f(x) = x^2 - 6x + 5

First derivative:

f'(x) = 2x - 6

Set the derivative to zero:

2x - 6 = 0

x = 3

Second derivative:

f''(x) = 2

Since the second derivative is positive, x = 3 gives a local minimum.

The function value is:

f(3) = 9 - 18 + 5 = -4

Therefore, the minimum point is (3, -4).

PRACTICAL APPLICATIONS
- Maximizing profit.
- Minimizing production costs.
- Optimizing material use.
- Studying motion.
- Measuring growth and decay.
- Calculating areas and accumulated quantities.

SUMMARY
Differentiation helps identify rates of change and extreme values, while integration helps calculate accumulated quantities. Together, they provide powerful tools for solving practical problems.
`
},

// BATCH 4 — 25 STUDY MATERIALS
// 5 courses | 2 Free + 3 Premium per course

// 1. PHY 102 — General Physics II

{
  id: "phy102-01",
  course: "PHY 102",
  title: "Electric Charges, Fields and Coulomb's Law",
  description: "Introduction to electrostatics, electric charges and electric fields.",
  type: "Free",
  content: `
ELECTROSTATICS

Electrostatics is the branch of physics that studies electric charges at rest.

ELECTRIC CHARGE

Electric charge is a fundamental property of matter responsible for electrical interactions.

There are two types:
1. Positive charge.
2. Negative charge.

Like charges repel each other, while unlike charges attract each other.

UNIT OF CHARGE

The SI unit of electric charge is the coulomb (C).

COULOMB'S LAW

Coulomb's law states that the electrostatic force between two stationary point charges is directly proportional to the product of their charges and inversely proportional to the square of the distance between them.

F = k|q1q2|/r²

Where:
F = electrostatic force.
k = electrostatic constant.
q1 and q2 = charges.
r = distance between the charges.

ELECTRIC FIELD

An electric field is a region where an electric charge experiences an electric force.

Electric field strength:

E = F/q

Its SI unit is N/C.

ELECTRIC FIELD LINES
- Begin on positive charges.
- End on negative charges or extend to infinity.
- Never cross one another.
- Indicate the direction of the electric field.

SUMMARY
Electrostatics explains the behaviour and interaction of stationary electric charges through forces and electric fields.
`
},
{
  id: "phy102-02",
  course: "PHY 102",
  title: "Electric Potential and Capacitance",
  description: "Understand electric potential, potential difference and capacitors.",
  type: "Free",
  content: `
ELECTRIC POTENTIAL

Electric potential at a point is the work done per unit positive charge in bringing the charge from infinity to that point.

V = W/q

Where:
V = electric potential.
W = work done.
q = charge.

The SI unit is the volt (V).

POTENTIAL DIFFERENCE

Potential difference is the work done per unit charge in moving a charge between two points.

CAPACITANCE

Capacitance is the ability of a conductor or capacitor to store electric charge.

C = Q/V

Where:
C = capacitance.
Q = charge.
V = potential difference.

The SI unit of capacitance is the farad (F).

CAPACITOR

A capacitor is an electrical component that stores electric charge and energy in an electric field.

TYPES OF CAPACITORS
- Ceramic capacitors.
- Electrolytic capacitors.
- Film capacitors.
- Variable capacitors.

ENERGY STORED IN A CAPACITOR

U = 1/2 CV²

Where U represents stored electrical energy.

APPLICATIONS
- Electronic circuits.
- Power supplies.
- Camera flashes.
- Signal filtering.
- Energy storage.

SUMMARY
Electric potential describes electrical energy per unit charge, while capacitance describes the ability to store charge.
`
},
{
  id: "phy102-03",
  course: "PHY 102",
  title: "Electric Circuits and Kirchhoff's Laws",
  description: "Study current, voltage, resistance and circuit analysis.",
  type: "Premium",
  content: `
ELECTRIC CURRENT

Electric current is the rate of flow of electric charge.

I = Q/t

Where:
I = current.
Q = charge.
t = time.

The SI unit is the ampere (A).

ELECTRICAL RESISTANCE

Resistance is the opposition to the flow of electric current.

Its SI unit is the ohm (Ω).

OHM'S LAW

Ohm's law states that, at constant physical conditions, current through a conductor is directly proportional to the potential difference across it.

V = IR

Where:
V = voltage.
I = current.
R = resistance.

SERIES CIRCUITS

In a series circuit:
- The same current flows through all components.
- Total resistance is the sum of individual resistances.

Rtotal = R1 + R2 + R3

PARALLEL CIRCUITS

In a parallel circuit:
- The voltage across each branch is the same.
- Current divides among branches.

1/Rtotal = 1/R1 + 1/R2 + 1/R3

KIRCHHOFF'S LAWS

1. Kirchhoff's Current Law (KCL)

The total current entering a junction equals the total current leaving it.

2. Kirchhoff's Voltage Law (KVL)

The algebraic sum of potential differences around a closed circuit loop is zero.

ELECTRICAL POWER

P = VI

Other forms:
P = I²R
P = V²/R

SUMMARY
Circuit analysis uses Ohm's law and Kirchhoff's laws to determine current, voltage and resistance in electrical networks.
`
},
{
  id: "phy102-04",
  course: "PHY 102",
  title: "Magnetism and Electromagnetic Induction",
  description: "Explore magnetic fields, magnetic forces and electromagnetic induction.",
  type: "Premium",
  content: `
MAGNETISM

Magnetism is a physical phenomenon associated with magnetic fields and magnetic forces.

MAGNETIC POLES

Every ordinary magnet has two poles:
- North pole.
- South pole.

Like magnetic poles repel, while unlike poles attract.

MAGNETIC FIELD

A magnetic field is a region where magnetic materials or moving electric charges experience magnetic forces.

MAGNETIC FORCE ON A MOVING CHARGE

F = qvB sin θ

Where:
q = charge.
v = velocity.
B = magnetic field strength.
θ = angle between velocity and magnetic field.

ELECTROMAGNETISM

Electromagnetism is the relationship between electricity and magnetism.

A current-carrying conductor produces a magnetic field around it.

ELECTROMAGNETIC INDUCTION

Electromagnetic induction is the production of an electromotive force when magnetic flux linking a circuit changes.

FARADAY'S LAW

The induced electromotive force is proportional to the rate of change of magnetic flux linkage.

ε = -N(dΦ/dt)

Where:
ε = induced electromotive force.
N = number of turns.
Φ = magnetic flux.

LENZ'S LAW

The direction of induced current is such that its magnetic effect opposes the change producing it.

APPLICATIONS
- Electric generators.
- Transformers.
- Induction cookers.
- Electric motors.
- Wireless charging systems.

SUMMARY
Magnetism and electromagnetic induction are fundamental to the operation of many electrical and electronic devices.
`
},
{
  id: "phy102-05",
  course: "PHY 102",
  title: "Alternating Current, Electromagnetic Waves and Applications",
  description: "Study AC circuits, electromagnetic waves and electrical applications.",
  type: "Premium",
  content: `
ALTERNATING CURRENT

Alternating current (AC) is an electric current that periodically changes direction.

DIRECT CURRENT

Direct current (DC) flows in one direction.

AC AND DC
- AC is commonly used in electrical power distribution.
- DC is supplied by batteries and many electronic power systems.

AC QUANTITIES

Frequency is the number of complete cycles per second.

Its SI unit is the hertz (Hz).

Period is the time taken to complete one cycle.

T = 1/f

ROOT MEAN SQUARE VALUE

For a sinusoidal alternating voltage:

Vrms = Vmax/√2

For a sinusoidal alternating current:

Irms = Imax/√2

TRANSFORMERS

A transformer transfers electrical energy between circuits through electromagnetic induction.

For an ideal transformer:

Vs/Vp = Ns/Np

Where:
Vs = secondary voltage.
Vp = primary voltage.
Ns = secondary turns.
Np = primary turns.

ELECTROMAGNETIC WAVES

Electromagnetic waves are waves consisting of changing electric and magnetic fields.

Examples include:
- Radio waves.
- Microwaves.
- Infrared radiation.
- Visible light.
- Ultraviolet radiation.
- X-rays.
- Gamma rays.

Electromagnetic waves can travel through a vacuum.

APPLICATIONS
- Radio and television communication.
- Medical imaging.
- Satellite communication.
- Microwave heating.
- Optical communication.

SUMMARY
Alternating current and electromagnetic waves are important in electrical power systems, communication and modern technology.
`
},

// 2. PHY 104 — General Physics IV

{
  id: "phy104-01",
  course: "PHY 104",
  title: "Introduction to Waves and Wave Motion",
  description: "Understand waves, their properties and classifications.",
  type: "Free",
  content: `
INTRODUCTION TO WAVES

A wave is a disturbance that transfers energy from one location to another without the overall transfer of matter.

TYPES OF WAVES

1. Mechanical waves
These require a material medium for propagation.

Examples include sound waves and water waves.

2. Electromagnetic waves
These do not require a material medium.

Examples include light and radio waves.

3. Transverse waves
Particles vibrate perpendicular to the direction of wave propagation.

4. Longitudinal waves
Particles vibrate parallel to the direction of wave propagation.

IMPORTANT WAVE TERMS

- Amplitude: Maximum displacement from the equilibrium position.
- Wavelength: Distance between successive points in the same phase.
- Frequency: Number of complete oscillations per second.
- Period: Time taken for one complete oscillation.
- Wave speed: Distance travelled by the wave per unit time.

WAVE EQUATION

v = fλ

Where:
v = wave speed.
f = frequency.
λ = wavelength.

PERIOD AND FREQUENCY

T = 1/f

Frequency is measured in hertz (Hz), while wavelength is measured in metres (m).

SUMMARY
Waves transfer energy and are classified according to their nature and the direction of particle vibration.
`
},
{
  id: "phy104-02",
  course: "PHY 104",
  title: "Sound Waves and Their Properties",
  description: "Study sound production, propagation and characteristics.",
  type: "Free",
  content: `
SOUND WAVES

Sound is a form of mechanical energy produced by vibrating objects.

Sound travels through a material medium such as solids, liquids and gases.

Sound cannot travel through a vacuum because it requires particles to transmit vibrations.

PROPERTIES OF SOUND

1. Pitch
Pitch describes how high or low a sound appears. It is related to frequency.

2. Loudness
Loudness is the perceived strength of a sound and is related to sound intensity.

3. Quality or Timbre
Timbre helps distinguish sounds produced by different sources even when they have the same pitch and loudness.

SPEED OF SOUND

The speed of sound depends on the properties and temperature of the medium.

Sound generally travels faster in solids than in gases.

ECHO

An echo is a reflected sound heard after the original sound.

APPLICATIONS OF SOUND
- Communication.
- Medical ultrasound.
- SONAR.
- Musical instruments.
- Industrial testing.

ULTRASOUND

Ultrasound refers to sound waves with frequencies above 20,000 Hz, beyond the usual upper limit of human hearing.

INFRASOUND

Infrasound refers to sound waves with frequencies below 20 Hz.

SUMMARY
Sound is a mechanical wave whose properties and speed depend on the medium through which it travels.
`
},
{
  id: "phy104-03",
  course: "PHY 104",
  title: "Wave Interference, Superposition and Standing Waves",
  description: "Understand the principle of superposition and wave interference.",
  type: "Premium",
  content: `
PRINCIPLE OF SUPERPOSITION

The principle of superposition states that when two or more waves overlap, the resultant displacement is the algebraic sum of the individual displacements.

WAVE INTERFERENCE

Interference occurs when waves overlap and combine.

TYPES OF INTERFERENCE

1. Constructive interference
Occurs when waves combine to produce a larger resultant amplitude.

2. Destructive interference
Occurs when waves combine to produce a smaller resultant amplitude.

COHERENT WAVES

Coherent waves have the same frequency and maintain a constant phase difference.

STANDING WAVES

A standing wave is formed by the superposition of two waves of the same frequency and amplitude travelling in opposite directions.

NODES AND ANTINODES

- Node: A point where displacement is always zero.
- Antinode: A point where maximum vibration occurs.

STANDING WAVES ON A STRING

For a string fixed at both ends:

L = nλ/2

Where:
L = string length.
n = number of loops.
λ = wavelength.

APPLICATIONS
- Musical instruments.
- Resonance experiments.
- Wave physics.
- Acoustic systems.

SUMMARY
Interference and superposition explain how waves combine, while standing waves produce fixed nodes and antinodes.
`
},
{
  id: "phy104-04",
  course: "PHY 104",
  title: "Optics: Reflection, Refraction and Lenses",
  description: "Explore light behaviour, mirrors, refraction and optical lenses.",
  type: "Premium",
  content: `
INTRODUCTION TO OPTICS

Optics is the branch of physics that studies light and its behaviour.

REFLECTION

Reflection is the bouncing back of light when it strikes a surface.

LAWS OF REFLECTION
1. The incident ray, reflected ray and normal lie in the same plane.
2. The angle of incidence equals the angle of reflection.

REFRACTION

Refraction is the change in direction of light when it passes from one medium to another because its speed changes.

SNELL'S LAW

n1 sin θ1 = n2 sin θ2

Where:
n1 and n2 are refractive indices.
θ1 and θ2 are the angles of incidence and refraction.

REFRACTIVE INDEX

n = c/v

Where:
c = speed of light in vacuum.
v = speed of light in the medium.

LENSES

A lens is a transparent optical material that refracts light.

TYPES OF LENSES

1. Convex lens
A converging lens that brings parallel rays together.

2. Concave lens
A diverging lens that spreads parallel rays apart.

LENS FORMULA

1/f = 1/u + 1/v

Using the appropriate sign convention:
f = focal length.
u = object distance.
v = image distance.

MAGNIFICATION

m = image height/object height

APPLICATIONS
- Cameras.
- Microscopes.
- Telescopes.
- Spectacles.
- Projectors.

SUMMARY
Optics explains the behaviour of light through reflection, refraction and the action of optical instruments.
`
},
{
  id: "phy104-05",
  course: "PHY 104",
  title: "Modern Physics: Atomic Structure and Radioactivity",
  description: "Introduction to atomic models, nuclear physics and radioactive decay.",
  type: "Premium",
  content: `
INTRODUCTION TO MODERN PHYSICS

Modern physics studies physical phenomena that cannot be fully explained by classical physics alone.

ATOMIC STRUCTURE

An atom consists of:
- Protons.
- Neutrons.
- Electrons.

Protons have positive charge, electrons have negative charge, and neutrons have no electric charge.

ATOMIC NUMBER

The atomic number is the number of protons in an atom's nucleus.

MASS NUMBER

The mass number is the total number of protons and neutrons.

RADIOACTIVITY

Radioactivity is the spontaneous emission of radiation from unstable atomic nuclei.

TYPES OF RADIOACTIVE EMISSION

1. Alpha radiation
Consists of helium nuclei.

2. Beta radiation
Consists of high-speed electrons or positrons.

3. Gamma radiation
Consists of high-energy electromagnetic radiation.

HALF-LIFE

Half-life is the time required for half of the radioactive nuclei in a sample to decay.

Radioactive decay equation:

N = N0(1/2)^(t/T)

Where:
N = remaining undecayed nuclei.
N0 = initial number of nuclei.
t = elapsed time.
T = half-life.

APPLICATIONS OF RADIOACTIVITY
- Medical diagnosis and treatment.
- Industrial testing.
- Scientific research.
- Dating archaeological materials.
- Nuclear energy.

RADIATION SAFETY

Radiation exposure should be controlled through appropriate shielding, distance, time management and safety procedures.

SUMMARY
Modern physics examines atomic and nuclear phenomena, including radioactive decay and its practical applications.
`
},

// 3. CHM 141 — General Chemistry I

{
  id: "chm141-01",
  course: "CHM 141",
  title: "Introduction to Chemistry and Atomic Structure",
  description: "Study basic chemistry, atoms, subatomic particles and atomic models.",
  type: "Free",
  content: `
INTRODUCTION TO CHEMISTRY

Chemistry is the branch of science concerned with the composition, structure, properties and transformations of matter.

MATTER

Matter is anything that has mass and occupies space.

STATES OF MATTER
1. Solid.
2. Liquid.
3. Gas.

BASIC CLASSIFICATION OF MATTER

- Elements: Pure substances containing one type of atom.
- Compounds: Substances formed when elements chemically combine in fixed proportions.
- Mixtures: Physical combinations of two or more substances.

ATOMIC STRUCTURE

An atom is the smallest unit of an element that retains its chemical identity.

SUBATOMIC PARTICLES

1. Proton
Positive charge, located in the nucleus.

2. Neutron
No electric charge, located in the nucleus.

3. Electron
Negative charge, found in regions surrounding the nucleus.

ATOMIC NUMBER

The atomic number is the number of protons in an atom.

MASS NUMBER

Mass number = Number of protons + Number of neutrons.

ISOTOPES

Isotopes are atoms of the same element with the same atomic number but different mass numbers.

EXAMPLES OF ISOTOPES
- Carbon-12.
- Carbon-13.
- Carbon-14.

SUMMARY
Chemistry studies matter and its transformations. Atomic structure explains the basic composition of elements.
`
},
{
  id: "chm141-02",
  course: "CHM 141",
  title: "Periodic Table and Chemical Elements",
  description: "Understand the organization of the periodic table and periodic trends.",
  type: "Free",
  content: `
THE PERIODIC TABLE

The periodic table is an arrangement of chemical elements according to increasing atomic number and recurring chemical properties.

PERIODS

Horizontal rows in the periodic table are called periods.

GROUPS

Vertical columns are called groups.

MAJOR CLASSIFICATIONS OF ELEMENTS

1. Metals
Generally good conductors of heat and electricity.

2. Non-metals
Generally poor conductors, although properties vary.

3. Metalloids
Elements with properties intermediate between metals and non-metals.

IMPORTANT GROUPS

- Group 1: Alkali metals.
- Group 2: Alkaline earth metals.
- Group 17: Halogens.
- Group 18: Noble gases.

PERIODIC TRENDS

1. Atomic radius
Generally decreases across a period and increases down a group.

2. Ionization energy
Generally increases across a period and decreases down a group.

3. Electronegativity
Generally increases across a period and decreases down a group, with exceptions.

4. Metallic character
Generally decreases across a period and increases down a group.

IMPORTANCE OF THE PERIODIC TABLE
- Predicts chemical behaviour.
- Organizes elements.
- Shows relationships between elements.
- Helps explain chemical bonding.

SUMMARY
The periodic table organizes elements and reveals patterns in their physical and chemical properties.
`
},
{
  id: "chm141-03",
  course: "CHM 141",
  title: "Chemical Bonding and Molecular Structure",
  description: "Explore ionic, covalent and metallic bonding.",
  type: "Premium",
  content: `
CHEMICAL BONDING

Chemical bonding refers to the attractive forces that hold atoms or ions together in chemical substances.

WHY ATOMS BOND

Atoms form chemical bonds to achieve more stable electronic arrangements.

TYPES OF CHEMICAL BONDS

1. Ionic bonding
Ionic bonding involves the transfer of electrons, usually from a metal to a non-metal, producing oppositely charged ions.

Example: Sodium chloride (NaCl).

2. Covalent bonding
Covalent bonding involves the sharing of electron pairs between atoms.

Examples:
- H2.
- H2O.
- CH4.

3. Metallic bonding
Metallic bonding involves attraction between positive metal ions and delocalized electrons.

POLAR AND NON-POLAR COVALENT BONDS

A polar covalent bond involves unequal sharing of electrons.

A non-polar covalent bond involves equal or nearly equal sharing of electrons.

MOLECULAR SHAPES

The Valence Shell Electron Pair Repulsion (VSEPR) theory explains molecular shapes based on repulsion between electron pairs.

COMMON SHAPES
- Linear.
- Trigonal planar.
- Tetrahedral.
- Trigonal pyramidal.
- Bent.

INTERMOLECULAR FORCES

These are attractive forces between molecules.

Examples include:
- London dispersion forces.
- Dipole-dipole interactions.
- Hydrogen bonding.

SUMMARY
Chemical bonding explains how atoms combine to form molecules and compounds with different structures and properties.
`
},
{
  id: "chm141-04",
  course: "CHM 141",
  title: "Chemical Reactions, Equations and Stoichiometry",
  description: "Learn chemical equations, balancing and quantitative chemical calculations.",
  type: "Premium",
  content: `
CHEMICAL REACTIONS

A chemical reaction is a process in which substances are transformed into new substances.

REACTANTS AND PRODUCTS

Reactants are the starting substances in a chemical reaction.

Products are the substances formed.

CHEMICAL EQUATIONS

A chemical equation represents a chemical reaction using symbols and formulae.

Example:

2H2 + O2 → 2H2O

BALANCING CHEMICAL EQUATIONS

A balanced equation has the same number of atoms of each element on both sides.

The equation is balanced by changing coefficients, not chemical formula subscripts.

TYPES OF CHEMICAL REACTIONS

- Combination reactions.
- Decomposition reactions.
- Displacement reactions.
- Double displacement reactions.
- Combustion reactions.
- Neutralization reactions.

STOICHIOMETRY

Stoichiometry is the quantitative study of relationships between reactants and products in chemical reactions.

THE MOLE

One mole contains approximately 6.022 × 10²³ elementary entities.

This number is called Avogadro's constant.

MOLE FORMULAE

Number of moles:

n = mass/molar mass

Number of particles:

N = n × Avogadro's constant

MOLARITY

Molarity is the number of moles of solute per litre of solution.

M = n/V

Where V is measured in litres.

SUMMARY
Chemical equations describe reactions, while stoichiometry uses balanced equations to calculate quantities of reactants and products.
`
},
{
  id: "chm141-05",
  course: "CHM 141",
  title: "Acids, Bases, Salts and Chemical Equilibrium",
  description: "Study acid-base concepts, pH, neutralization and equilibrium.",
  type: "Premium",
  content: `
ACIDS AND BASES

An acid is a substance that donates protons in the Brønsted-Lowry definition.

A base is a substance that accepts protons in the Brønsted-Lowry definition.

ARRHENIUS CONCEPT

An Arrhenius acid increases hydrogen ion concentration in aqueous solution.

An Arrhenius base increases hydroxide ion concentration in aqueous solution.

ACID AND BASE PROPERTIES

Acids commonly:
- Have pH below 7 in aqueous solution.
- Turn blue litmus red.
- React with some metals to produce hydrogen gas.

Bases commonly:
- Have pH above 7 in aqueous solution.
- Turn red litmus blue.
- Neutralize acids.

THE pH SCALE

pH = -log10[H+]

At approximately 25°C:
- pH below 7: Acidic.
- pH equal to 7: Neutral.
- pH above 7: Basic.

NEUTRALIZATION

Neutralization occurs when an acid reacts with a base to form salt and water.

Example:

HCl + NaOH → NaCl + H2O

CHEMICAL EQUILIBRIUM

Chemical equilibrium is a dynamic condition in which the forward and reverse reaction rates are equal.

LE CHATELIER'S PRINCIPLE

When a system at equilibrium is disturbed, the system shifts in a direction that tends to oppose the disturbance.

FACTORS AFFECTING EQUILIBRIUM
- Concentration.
- Pressure for gaseous systems.
- Temperature.

Catalysts change the rate at which equilibrium is reached but do not change the equilibrium position.

SUMMARY
Acid-base chemistry explains pH and neutralization, while equilibrium describes reversible reactions at balanced reaction rates.
`
},

// 4. GST 111 — Communication in English

{
  id: "gst111-01",
  course: "GST 111",
  title: "Introduction to Communication and Language Skills",
  description: "Understand communication, its elements and importance.",
  type: "Free",
  content: `
INTRODUCTION TO COMMUNICATION

Communication is the process of sending, receiving and interpreting information, ideas or feelings between individuals or groups.

ELEMENTS OF COMMUNICATION

1. Sender: The person who initiates the message.
2. Message: The information being communicated.
3. Encoding: Converting an idea into a form that can be transmitted.
4. Channel: The medium used to send the message.
5. Receiver: The person who receives the message.
6. Decoding: Interpreting the message.
7. Feedback: The receiver's response.
8. Noise: Anything that interferes with communication.

TYPES OF COMMUNICATION

- Verbal communication.
- Non-verbal communication.
- Written communication.
- Visual communication.

FORMS OF VERBAL COMMUNICATION
- Oral communication.
- Spoken presentations.
- Discussions.
- Interviews.

IMPORTANCE OF COMMUNICATION
- Promotes understanding.
- Supports education.
- Encourages cooperation.
- Helps solve problems.
- Supports social relationships.

BARRIERS TO COMMUNICATION
- Language differences.
- Physical noise.
- Poor listening.
- Emotional distractions.
- Unclear messages.
- Cultural differences.

EFFECTIVE COMMUNICATION

Effective communication requires clarity, appropriate language, active listening and useful feedback.

SUMMARY
Communication enables people to exchange information and develop mutual understanding.
`
},
{
  id: "gst111-02",
  course: "GST 111",
  title: "Grammar, Parts of Speech and Sentence Construction",
  description: "Study English grammar and the construction of correct sentences.",
  type: "Free",
  content: `
ENGLISH GRAMMAR

Grammar refers to the rules governing the structure and use of a language.

PARTS OF SPEECH

1. Noun
Names a person, place, thing or idea.

Example: Student, Lagos, book.

2. Pronoun
Replaces a noun.

Example: He, she, they, we.

3. Verb
Expresses an action or state.

Example: Run, write, think.

4. Adjective
Describes a noun or pronoun.

Example: Beautiful, intelligent, tall.

5. Adverb
Modifies a verb, adjective or another adverb.

Example: Quickly, carefully, very.

6. Preposition
Shows relationships between words.

Example: In, on, under, between.

7. Conjunction
Connects words, phrases or clauses.

Example: And, but, because.

8. Interjection
Expresses sudden emotion.

Example: Wow! Oh!

SENTENCE STRUCTURE

A sentence is a group of words that expresses a complete thought.

BASIC SENTENCE ELEMENTS
- Subject.
- Verb.
- Object or complement, where required.

EXAMPLE

The student reads a book.

Subject: The student.
Verb: reads.
Object: a book.

TYPES OF SENTENCES
- Simple sentence.
- Compound sentence.
- Complex sentence.
- Compound-complex sentence.

SUBJECT-VERB AGREEMENT

A singular subject generally takes a singular verb, while a plural subject generally takes a plural verb.

Example:
She writes.
They write.

SUMMARY
Grammar helps speakers and writers organize words correctly to communicate clear and meaningful messages.
`
},
{
  id: "gst111-03",
  course: "GST 111",
  title: "Reading Comprehension and Vocabulary Development",
  description: "Develop reading strategies, comprehension and vocabulary skills.",
  type: "Premium",
  content: `
READING COMPREHENSION

Reading comprehension is the ability to understand, interpret and evaluate written information.

IMPORTANCE OF READING
- Increases knowledge.
- Improves vocabulary.
- Develops critical thinking.
- Supports academic performance.
- Improves writing ability.

READING TECHNIQUES

1. Skimming
Reading quickly to identify the main idea.

2. Scanning
Looking quickly for specific information.

3. Intensive reading
Reading carefully for detailed understanding.

4. Extensive reading
Reading longer materials for general understanding and enjoyment.

MAIN IDEA

The main idea is the central point or message of a passage.

SUPPORTING DETAILS

Supporting details provide explanations, evidence or examples that develop the main idea.

INFERENCE

An inference is a reasonable conclusion drawn from information in a passage.

VOCABULARY DEVELOPMENT

Vocabulary refers to the words a person understands and uses.

WAYS TO IMPROVE VOCABULARY
- Read regularly.
- Use a dictionary.
- Learn word meanings in context.
- Study synonyms and antonyms.
- Practise using new words.
- Maintain a vocabulary notebook.

CONTEXT CLUES

Context clues are surrounding words or sentences that help explain the meaning of an unfamiliar word.

SUMMARY
Effective reading requires identifying main ideas, understanding details, making inferences and developing vocabulary.
`
},
{
  id: "gst111-04",
  course: "GST 111",
  title: "Essay Writing, Paragraph Development and Academic Writing",
  description: "Learn how to organize paragraphs and produce clear academic essays.",
  type: "Premium",
  content: `
ESSAY WRITING

An essay is a structured piece of writing that discusses, explains or argues a particular subject.

BASIC STRUCTURE OF AN ESSAY

1. Introduction
Introduces the topic and presents the central idea or thesis.

2. Body
Contains paragraphs that explain and support the main argument.

3. Conclusion
Summarizes the discussion and reinforces the central message.

PARAGRAPH DEVELOPMENT

A good paragraph generally contains:
- Topic sentence.
- Supporting sentences.
- Relevant examples or evidence.
- Concluding or linking sentence where appropriate.

TYPES OF ESSAYS

1. Narrative essay
Tells a story or describes events.

2. Descriptive essay
Provides detailed descriptions.

3. Expository essay
Explains or informs.

4. Argumentative essay
Presents a position supported by reasons and evidence.

ACADEMIC WRITING

Academic writing is formal writing used in educational and research settings.

CHARACTERISTICS
- Clarity.
- Accuracy.
- Logical organization.
- Formal language.
- Evidence-based arguments.
- Appropriate referencing.

COMMON WRITING ERRORS
- Poor punctuation.
- Incorrect grammar.
- Repetition.
- Unclear expressions.
- Weak paragraph organization.
- Unsupported claims.

PLANNING AN ESSAY
1. Understand the question.
2. Brainstorm ideas.
3. Organize the main points.
4. Prepare an outline.
5. Write the first draft.
6. Edit and proofread.

SUMMARY
Good academic writing depends on clear organization, accurate language, relevant evidence and careful proofreading.
`
},
{
  id: "gst111-05",
  course: "GST 111",
  title: "Oral Communication, Listening and Public Speaking",
  description: "Develop effective speaking, listening and presentation skills.",
  type: "Premium",
  content: `
ORAL COMMUNICATION

Oral communication involves exchanging information through spoken words.

EXAMPLES
- Conversations.
- Interviews.
- Lectures.
- Meetings.
- Debates.
- Public presentations.

ACTIVE LISTENING

Active listening means paying careful attention to a speaker and demonstrating understanding.

GOOD LISTENING PRACTICES
- Maintain appropriate attention.
- Avoid unnecessary interruptions.
- Ask relevant questions.
- Identify important points.
- Provide suitable feedback.

PUBLIC SPEAKING

Public speaking is the act of presenting information or ideas to an audience.

PREPARING A PRESENTATION
1. Identify the topic.
2. Understand the audience.
3. Research relevant information.
4. Organize the presentation.
5. Prepare supporting materials.
6. Practise delivery.

QUALITIES OF AN EFFECTIVE SPEAKER
- Confidence.
- Clear pronunciation.
- Appropriate pace.
- Good organization.
- Audience awareness.
- Suitable body language.

NON-VERBAL COMMUNICATION

Non-verbal communication involves conveying meaning without spoken or written words.

Examples include:
- Facial expressions.
- Gestures.
- Posture.
- Eye contact.
- Body movement.

PRESENTATION ANXIETY

Presentation anxiety is nervousness experienced when speaking before an audience.

WAYS TO MANAGE IT
- Prepare thoroughly.
- Practise beforehand.
- Breathe calmly.
- Organize notes.
- Focus on communicating the message.

SUMMARY
Effective oral communication combines clear speaking, active listening, appropriate non-verbal behaviour and organized presentation.
`
},

// 5. MTH 101 — Elementary Mathematics I (Algebra and Trigonometry)

{
  id: "mth101-01",
  course: "MTH 101",
  title: "Number Systems, Sets and Basic Algebra",
  description: "Study number classifications, set operations and algebraic expressions.",
  type: "Free",
  content: `
NUMBER SYSTEMS

A number system is a way of classifying and representing numbers.

COMMON NUMBER SETS

1. Natural numbers: 1, 2, 3, 4, ...
2. Whole numbers: 0, 1, 2, 3, ...
3. Integers: ..., -2, -1, 0, 1, 2, ...
4. Rational numbers: Numbers expressible as a/b, where a and b are integers and b is not zero.
5. Irrational numbers: Numbers that cannot be expressed as a ratio of two integers.
6. Real numbers: The set containing rational and irrational numbers.

SETS

A set is a well-defined collection of objects.

Example:

A = {1, 2, 3, 4}

SET OPERATIONS

- Union: Elements belonging to either set.
- Intersection: Elements common to both sets.
- Difference: Elements belonging to one set but not another.
- Complement: Elements outside a set but within the universal set.

ALGEBRA

Algebra uses letters and symbols to represent numbers and relationships.

ALGEBRAIC EXPRESSIONS

Example:

3x + 5

Here, x is a variable, 3 is its coefficient and 5 is a constant.

LIKE TERMS

Like terms have the same variables raised to the same powers.

Example:

3x + 5x = 8x

BASIC EQUATION

An equation states that two expressions are equal.

Example:

2x + 4 = 10

2x = 6

x = 3

SUMMARY
Number systems classify numbers, set theory organizes collections, and algebra uses symbols to represent mathematical relationships.
`
},
{
  id: "mth101-02",
  course: "MTH 101",
  title: "Linear Equations, Inequalities and Simultaneous Equations",
  description: "Learn to solve equations and inequalities involving one or more variables.",
  type: "Free",
  content: `
LINEAR EQUATIONS

A linear equation is an equation in which the highest power of the variable is one.

GENERAL FORM

ax + b = 0

Where a is not zero.

WORKED EXAMPLE

Solve:

3x + 6 = 18

3x = 12

x = 4

INEQUALITIES

An inequality compares two quantities using:
- Greater than (>).
- Less than (<).
- Greater than or equal to (≥).
- Less than or equal to (≤).

EXAMPLE

2x + 4 > 10

2x > 6

x > 3

IMPORTANT RULE

When multiplying or dividing an inequality by a negative number, reverse the inequality sign.

SIMULTANEOUS EQUATIONS

Simultaneous equations are two or more equations solved together to find values satisfying all the equations.

METHODS OF SOLUTION
1. Substitution.
2. Elimination.
3. Graphical method.

WORKED EXAMPLE

x + y = 7
x - y = 1

Adding the equations:

2x = 8

x = 4

Substitute into x + y = 7:

4 + y = 7

y = 3

Therefore, x = 4 and y = 3.

SUMMARY
Linear equations, inequalities and simultaneous equations are fundamental tools for solving mathematical problems involving unknown quantities.
`
},
{
  id: "mth101-03",
  course: "MTH 101",
  title: "Quadratic Equations and Polynomial Functions",
  description: "Study quadratic equations, factorization and the quadratic formula.",
  type: "Premium",
  content: `
QUADRATIC EQUATIONS

A quadratic equation is an equation of degree two.

GENERAL FORM

ax² + bx + c = 0

Where a is not zero.

METHODS OF SOLVING QUADRATIC EQUATIONS

1. Factorization.
2. Completing the square.
3. Quadratic formula.
4. Graphical method.

QUADRATIC FORMULA

x = [-b ± √(b² - 4ac)]/2a

DISCRIMINANT

The discriminant is:

D = b² - 4ac

It determines the nature of the roots.

- D > 0: Two distinct real roots.
- D = 0: Two equal real roots.
- D < 0: Two complex conjugate roots.

WORKED EXAMPLE

Solve:

x² - 5x + 6 = 0

Factorize:

(x - 2)(x - 3) = 0

Therefore:

x = 2 or x = 3.

POLYNOMIALS

A polynomial is an algebraic expression containing variables with non-negative integer powers and numerical coefficients.

Example:

P(x) = 2x³ + 3x² - x + 4

DEGREE OF A POLYNOMIAL

The degree is the highest power of the variable with a non-zero coefficient.

POLYNOMIAL OPERATIONS
- Addition.
- Subtraction.
- Multiplication.
- Division.
- Factorization.

SUMMARY
Quadratic equations and polynomial functions are important in algebra, modelling and mathematical problem-solving.
`
},
{
  id: "mth101-04",
  course: "MTH 101",
  title: "Trigonometric Ratios and Identities",
  description: "Understand trigonometric functions, ratios and fundamental identities.",
  type: "Premium",
  content: `
INTRODUCTION TO TRIGONOMETRY

Trigonometry is the branch of mathematics concerned with relationships between angles and sides of triangles.

TRIGONOMETRIC RATIOS

For a right-angled triangle:

sin θ = Opposite/Hypotenuse

cos θ = Adjacent/Hypotenuse

tan θ = Opposite/Adjacent

RECIPROCAL RATIOS

cosec θ = 1/sin θ

sec θ = 1/cos θ

cot θ = 1/tan θ

FUNDAMENTAL IDENTITIES

sin² θ + cos² θ = 1

1 + tan² θ = sec² θ

1 + cot² θ = cosec² θ

SPECIAL ANGLES

Common angles include:
0°, 30°, 45°, 60° and 90°.

IMPORTANT VALUES

sin 30° = 1/2

cos 60° = 1/2

sin 90° = 1

cos 0° = 1

tan 45° = 1

ANGLE MEASUREMENT

Angles may be measured in degrees or radians.

π radians = 180°

To convert degrees to radians:

Radians = Degrees × π/180

APPLICATIONS
- Navigation.
- Surveying.
- Engineering.
- Architecture.
- Physics.
- Measurement of heights and distances.

SUMMARY
Trigonometric ratios and identities establish mathematical relationships between angles and sides and are widely used in practical calculations.
`
},
{
  id: "mth101-05",
  course: "MTH 101",
  title: "Coordinate Geometry, Straight Lines and Applications",
  description: "Learn Cartesian coordinates, gradients, equations of lines and distance calculations.",
  type: "Premium",
  content: `
COORDINATE GEOMETRY

Coordinate geometry combines algebra and geometry to study shapes and positions using coordinates.

CARTESIAN COORDINATE SYSTEM

A Cartesian plane consists of:
- Horizontal x-axis.
- Vertical y-axis.
- Origin (0,0).

A point is represented by an ordered pair (x,y).

DISTANCE FORMULA

For points A(x1,y1) and B(x2,y2):

d = √[(x2 - x1)² + (y2 - y1)²]

MIDPOINT FORMULA

Midpoint = ((x1+x2)/2, (y1+y2)/2)

GRADIENT OF A STRAIGHT LINE

m = (y2-y1)/(x2-x1)

Where x2 is not equal to x1.

EQUATION OF A STRAIGHT LINE

Slope-intercept form:

y = mx + c

Where:
m = gradient.
c = y-intercept.

POINT-SLOPE FORM

y - y1 = m(x - x1)

PARALLEL LINES

Parallel straight lines have equal gradients.

PERPENDICULAR LINES

For two non-vertical perpendicular lines:

m1 × m2 = -1

APPLICATIONS OF COORDINATE GEOMETRY
- Mapping locations.
- Engineering design.
- Construction.
- Navigation.
- Graph analysis.
- Scientific modelling.

SUMMARY
Coordinate geometry uses numerical coordinates and algebraic equations to describe positions, distances, gradients and geometric relationships.
`
},

// BATCH 5 — 25 STUDY MATERIALS
// 5 courses | 2 Free + 3 Premium per course

// 1. MTH 103 — Elementary Mathematics III (Vectors and Dynamics)

{
  id: "mth103-01",
  course: "MTH 103",
  title: "Introduction to Vectors and Scalar Quantities",
  description: "Understand vectors, scalars and their representation.",
  type: "Free",
  content: `
INTRODUCTION TO VECTORS

A vector is a quantity that has both magnitude and direction.

A scalar is a quantity that has magnitude only.

EXAMPLES OF SCALAR QUANTITIES
- Mass.
- Time.
- Temperature.
- Distance.
- Speed.
- Energy.

EXAMPLES OF VECTOR QUANTITIES
- Displacement.
- Velocity.
- Acceleration.
- Force.
- Momentum.

VECTOR REPRESENTATION

Vectors are commonly represented by arrows. The length of the arrow represents magnitude, while its direction represents the direction of the vector.

VECTOR NOTATION

A vector may be written as:

A = (a, b)

In three dimensions:

A = (a, b, c)

MAGNITUDE OF A VECTOR

For a two-dimensional vector:

|A| = √(a² + b²)

For a three-dimensional vector:

|A| = √(a² + b² + c²)

EQUAL VECTORS

Two vectors are equal if they have the same magnitude and direction.

NEGATIVE VECTORS

A negative vector has the same magnitude as the original vector but points in the opposite direction.

IMPORTANCE OF VECTORS
Vectors are used in physics, engineering, navigation and mathematics to describe quantities with direction.

SUMMARY
Vectors have magnitude and direction, while scalars have magnitude only. Both are important in describing physical quantities.
`
},
{
  id: "mth103-02",
  course: "MTH 103",
  title: "Vector Addition, Subtraction and Components",
  description: "Learn how to combine vectors and resolve them into components.",
  type: "Free",
  content: `
VECTOR ADDITION

Vector addition is the process of combining two or more vectors to obtain a resultant vector.

If:

A = (a1, a2)

B = (b1, b2)

Then:

A + B = (a1 + b1, a2 + b2)

VECTOR SUBTRACTION

A - B = (a1 - b1, a2 - b2)

RESOLUTION OF VECTORS

Resolving a vector means separating it into components along chosen directions.

For a vector A making an angle θ with the positive x-axis:

Ax = A cos θ

Ay = A sin θ

RESULTANT MAGNITUDE

For perpendicular components:

R = √(Rx² + Ry²)

DIRECTION OF RESULTANT

θ = tan⁻¹(Ry/Rx)

The correct quadrant must be considered when determining direction.

WORKED EXAMPLE

A vector has magnitude 10 units and makes an angle of 30° with the horizontal.

Horizontal component:

Ax = 10 cos 30°
Ax ≈ 8.66 units.

Vertical component:

Ay = 10 sin 30°
Ay = 5 units.

VECTOR METHODS
- Triangle method.
- Parallelogram method.
- Polygon method.
- Component method.

SUMMARY
Vectors can be added, subtracted and resolved into components to simplify mathematical and physical calculations.
`
},
{
  id: "mth103-03",
  course: "MTH 103",
  title: "Dot Product, Cross Product and Vector Applications",
  description: "Study scalar products, vector products and their applications.",
  type: "Premium",
  content: `
DOT PRODUCT

The dot product of two vectors produces a scalar quantity.

For vectors A and B:

A · B = |A||B|cos θ

In component form:

A · B = AxBx + AyBy + AzBz

Where θ is the angle between the vectors.

APPLICATIONS OF DOT PRODUCT
- Calculating work done.
- Determining the angle between vectors.
- Testing perpendicularity.

If:

A · B = 0

For non-zero vectors, the vectors are perpendicular.

CROSS PRODUCT

The cross product of two vectors produces another vector perpendicular to both original vectors.

|A × B| = |A||B|sin θ

The direction is determined using the right-hand rule.

APPLICATIONS OF CROSS PRODUCT
- Torque.
- Angular momentum.
- Magnetic force.
- Area calculations.

WORK DONE

Work done by a constant force is:

W = F · s

W = Fs cos θ

Where:
F = force.
s = displacement.
θ = angle between force and displacement.

EXAMPLE

A force of 20 N moves an object through 5 m in the same direction.

W = 20 × 5 × cos 0°

W = 100 J.

SUMMARY
The dot product produces a scalar and the cross product produces a vector. Both are important in physics and engineering.
`
},
{
  id: "mth103-04",
  course: "MTH 103",
  title: "Introduction to Dynamics and Equations of Motion",
  description: "Understand motion, displacement, velocity and acceleration.",
  type: "Premium",
  content: `
INTRODUCTION TO DYNAMICS

Dynamics is the branch of mechanics concerned with the motion of bodies and the forces responsible for that motion.

IMPORTANT MOTION TERMS

Distance: The total length of the path travelled.

Displacement: The change in position in a specified direction.

Speed: Distance travelled per unit time.

Velocity: Rate of change of displacement.

Acceleration: Rate of change of velocity.

UNIFORM MOTION

Uniform motion occurs when an object moves with constant velocity.

UNIFORMLY ACCELERATED MOTION

When acceleration is constant, the following equations apply:

v = u + at

s = ut + ½at²

v² = u² + 2as

s = ½(u + v)t

Where:
u = initial velocity.
v = final velocity.
a = acceleration.
t = time.
s = displacement.

WORKED EXAMPLE

A vehicle starts from rest and accelerates uniformly at 2 m/s² for 5 seconds.

u = 0
a = 2
t = 5

v = u + at

v = 0 + (2 × 5)

v = 10 m/s.

NEWTON'S LAWS OF MOTION

First law: A body remains at rest or in uniform straight-line motion unless acted upon by a resultant external force.

Second law: The resultant force equals the rate of change of momentum. For constant mass:

F = ma

Third law: For every action, there is an equal and opposite reaction.

SUMMARY
Dynamics studies motion and the forces that cause it. Equations of motion help solve problems involving constant acceleration.
`
},
{
  id: "mth103-05",
  course: "MTH 103",
  title: "Projectiles, Circular Motion and Applications of Dynamics",
  description: "Explore projectile motion, circular motion and practical mechanics.",
  type: "Premium",
  content: `
PROJECTILE MOTION

Projectile motion is the motion of an object launched into the air under the influence of gravity, assuming air resistance is negligible.

A projectile has:
- Horizontal motion.
- Vertical motion.

HORIZONTAL COMPONENT

ux = u cos θ

VERTICAL COMPONENT

uy = u sin θ

TIME OF FLIGHT

For a projectile landing at the same vertical level from which it was launched:

T = 2u sin θ/g

MAXIMUM HEIGHT

H = u²sin²θ/(2g)

HORIZONTAL RANGE

R = u²sin 2θ/g

Where:
u = initial speed.
θ = angle of projection.
g = acceleration due to gravity.

CIRCULAR MOTION

Circular motion occurs when an object moves along a circular path.

ANGULAR VELOCITY

ω = θ/t

CENTRIPETAL ACCELERATION

a = v²/r

CENTRIPETAL FORCE

F = mv²/r

Where:
m = mass.
v = linear speed.
r = radius of circular path.

MOMENT OF A FORCE

The moment of a force is its turning effect about a point or axis.

Moment = Force × Perpendicular distance

APPLICATIONS
- Vehicle motion.
- Satellite motion.
- Sports.
- Engineering design.
- Transportation.
- Machine operation.

SUMMARY
Projectile and circular motion are important areas of dynamics. Their mathematical relationships help explain the movement of objects in everyday life and engineering.
`
},

// 2. PHY 101 — General Physics I

{
  id: "phy101-01",
  course: "PHY 101",
  title: "Physical Quantities, Units and Measurements",
  description: "Introduction to measurement, SI units and physical quantities.",
  type: "Free",
  content: `
PHYSICAL QUANTITIES

A physical quantity is a measurable property of a body or phenomenon.

Examples include length, mass, time, temperature and force.

FUNDAMENTAL PHYSICAL QUANTITIES

The seven SI base quantities are:

1. Length — metre (m).
2. Mass — kilogram (kg).
3. Time — second (s).
4. Electric current — ampere (A).
5. Thermodynamic temperature — kelvin (K).
6. Amount of substance — mole (mol).
7. Luminous intensity — candela (cd).

DERIVED QUANTITIES

Derived quantities are obtained by combining base quantities.

Examples:
- Area: m².
- Volume: m³.
- Speed: m/s.
- Acceleration: m/s².
- Force: newton (N).
- Pressure: pascal (Pa).

MEASURING INSTRUMENTS
- Metre rule: Measures length.
- Vernier calipers: Measures internal and external dimensions.
- Micrometer screw gauge: Measures small thicknesses and diameters.
- Stopwatch: Measures time.
- Balance: Measures mass.
- Thermometer: Measures temperature.

ACCURACY AND PRECISION

Accuracy describes how close a measurement is to the true or accepted value.

Precision describes how close repeated measurements are to one another.

SOURCES OF ERRORS
- Instrumental errors.
- Personal errors.
- Environmental errors.
- Random errors.

SIGNIFICANT FIGURES

Significant figures are the meaningful digits in a measured or calculated quantity.

SUMMARY
Measurement is fundamental to physics. Correct units, suitable instruments and careful handling of errors improve the reliability of results.
`
},
{
  id: "phy101-02",
  course: "PHY 101",
  title: "Motion, Speed, Velocity and Acceleration",
  description: "Study the basic concepts and equations of linear motion.",
  type: "Free",
  content: `
MOTION

Motion is the change in position of an object with time relative to a reference point.

DISTANCE

Distance is the total length of the path travelled.

DISPLACEMENT

Displacement is the change in position in a particular direction.

SPEED

Speed is the rate of change of distance.

Speed = Distance/Time

VELOCITY

Velocity is the rate of change of displacement.

Velocity = Displacement/Time

ACCELERATION

Acceleration is the rate of change of velocity.

a = (v - u)/t

Where:
v = final velocity.
u = initial velocity.
t = time.

EQUATIONS OF UNIFORMLY ACCELERATED MOTION

v = u + at

s = ut + ½at²

v² = u² + 2as

s = ½(u + v)t

GRAPHS OF MOTION

Distance-time graph:
The gradient represents speed.

Displacement-time graph:
The gradient represents velocity.

Velocity-time graph:
The gradient represents acceleration, while the area under the graph represents displacement.

EXAMPLE

A car travels 100 metres in 20 seconds.

Speed = 100/20

Speed = 5 m/s.

SUMMARY
Motion is described using distance, displacement, speed, velocity and acceleration. Graphs and equations help analyse moving objects.
`
},
{
  id: "phy101-03",
  course: "PHY 101",
  title: "Newton's Laws, Force and Friction",
  description: "Understand force, inertia, Newton's laws and frictional forces.",
  type: "Premium",
  content: `
FORCE

Force is a push or pull that can change or attempt to change the state of motion or shape of an object.

The SI unit of force is the newton (N).

NEWTON'S FIRST LAW

A body remains at rest or continues in uniform straight-line motion unless acted upon by a resultant external force.

This law is also known as the law of inertia.

INERTIA

Inertia is the tendency of a body to resist changes in its state of rest or motion.

NEWTON'S SECOND LAW

The resultant force is equal to the rate of change of momentum.

For constant mass:

F = ma

NEWTON'S THIRD LAW

For every action, there is an equal and opposite reaction.

MOMENTUM

Momentum is the product of mass and velocity.

p = mv

FRICTION

Friction is a force that opposes relative motion or the tendency of relative motion between surfaces in contact.

TYPES OF FRICTION
- Static friction.
- Sliding friction.
- Rolling friction.

COEFFICIENT OF FRICTION

For limiting friction:

μ = F/N

Where:
μ = coefficient of friction.
F = limiting friction.
N = normal reaction.

ADVANTAGES OF FRICTION
- Allows walking.
- Enables vehicle braking.
- Helps objects remain in position.

DISADVANTAGES OF FRICTION
- Causes wear and tear.
- Produces unwanted heat.
- Reduces mechanical efficiency.

SUMMARY
Newton's laws explain the relationship between force and motion. Friction opposes relative motion and has both useful and harmful effects.
`
},
{
  id: "phy101-04",
  course: "PHY 101",
  title: "Work, Energy, Power and Conservation of Energy",
  description: "Study mechanical work, energy transformations and power.",
  type: "Premium",
  content: `
WORK

Work is done when a force causes displacement.

For a constant force:

W = Fs cos θ

Where:
W = work done.
F = force.
s = displacement.
θ = angle between force and displacement.

The SI unit is the joule (J).

KINETIC ENERGY

Kinetic energy is the energy possessed by a body due to its motion.

KE = ½mv²

POTENTIAL ENERGY

Gravitational potential energy is energy associated with position in a gravitational field.

PE = mgh

Where:
m = mass.
g = gravitational acceleration.
h = height.

POWER

Power is the rate at which work is done or energy is transferred.

P = W/t

The SI unit is the watt (W).

CONSERVATION OF ENERGY

The law of conservation of energy states that energy cannot be created or destroyed; it can only be transformed from one form to another.

MECHANICAL ENERGY

Mechanical energy is the sum of kinetic and potential energy.

ME = KE + PE

EFFICIENCY

Efficiency = (Useful output energy/Input energy) × 100%

APPLICATIONS
- Machines.
- Vehicles.
- Hydroelectric power.
- Lifting systems.
- Industrial equipment.

SUMMARY
Work involves force and displacement. Energy is the capacity to do work, while power measures how quickly work is done.
`
},
{
  id: "phy101-05",
  course: "PHY 101",
  title: "Momentum, Collisions and Simple Machines",
  description: "Explore momentum conservation, collisions and mechanical advantage.",
  type: "Premium",
  content: `
MOMENTUM

Momentum is the product of the mass and velocity of a body.

p = mv

Its SI unit is kg m/s.

IMPULSE

Impulse is the product of force and the time interval over which it acts.

J = FΔt

Impulse equals the change in momentum:

J = Δp

CONSERVATION OF MOMENTUM

The total momentum of an isolated system remains constant if no resultant external force acts on it.

COLLISIONS

A collision occurs when two or more bodies interact over a relatively short time.

TYPES OF COLLISIONS

1. Elastic collision
Both total momentum and total kinetic energy are conserved.

2. Inelastic collision
Momentum is conserved in an isolated system, but kinetic energy is not conserved.

3. Perfectly inelastic collision
The colliding bodies stick together after collision.

SIMPLE MACHINES

A simple machine makes work easier by changing the magnitude or direction of a force.

EXAMPLES
- Lever.
- Pulley.
- Inclined plane.
- Wheel and axle.
- Screw.
- Wedge.

MECHANICAL ADVANTAGE

Mechanical advantage = Load/Effort

VELOCITY RATIO

Velocity ratio = Distance moved by effort/Distance moved by load

EFFICIENCY

Efficiency = (Mechanical advantage/Velocity ratio) × 100%

SUMMARY
Momentum describes motion quantitatively, and the conservation principle is useful in collision analysis. Simple machines help perform tasks by modifying applied forces.
`
},

// 3. STA 111 — Descriptive Statistics

{
  id: "sta111-01",
  course: "STA 111",
  title: "Introduction to Statistics and Data Collection",
  description: "Understand statistics, data types and methods of collecting information.",
  type: "Free",
  content: `
INTRODUCTION TO STATISTICS

Statistics is the science of collecting, organizing, presenting, analysing and interpreting data.

IMPORTANCE OF STATISTICS
- Supports decision-making.
- Helps summarize information.
- Identifies patterns.
- Supports scientific research.
- Helps compare groups.
- Assists planning and forecasting.

TYPES OF STATISTICS

1. Descriptive statistics
Methods used to organize, summarize and present data.

2. Inferential statistics
Methods used to draw conclusions about a population from sample information.

POPULATION

A population is the entire group of individuals or observations under investigation.

SAMPLE

A sample is a subset selected from a population.

DATA

Data are facts, observations or measurements collected for analysis.

TYPES OF DATA

Qualitative data:
Describe categories or qualities.

Examples: gender category, colour and occupation.

Quantitative data:
Represent numerical quantities.

Examples: age, height and income.

DISCRETE DATA

Discrete data take countable values.

Example: Number of students in a classroom.

CONTINUOUS DATA

Continuous data can take any value within an interval.

Example: Height or temperature.

METHODS OF DATA COLLECTION
- Observation.
- Interviews.
- Questionnaires.
- Experiments.
- Existing records.

SUMMARY
Statistics helps convert raw data into meaningful information. Understanding populations, samples and data types is essential for statistical analysis.
`
},
{
  id: "sta111-02",
  course: "STA 111",
  title: "Data Presentation: Tables, Charts and Graphs",
  description: "Learn how to organize and present statistical data clearly.",
  type: "Free",
  content: `
DATA PRESENTATION

Data presentation involves arranging information in a clear form for understanding and interpretation.

FREQUENCY DISTRIBUTION

A frequency distribution shows how often each value or class occurs.

IMPORTANT TERMS

Frequency: Number of times a value occurs.

Class interval: A group or range of values.

Class midpoint: The average of the lower and upper class limits.

Cumulative frequency: The running total of frequencies.

TYPES OF DATA PRESENTATION

1. Tables
Arrange information in rows and columns.

2. Bar charts
Use separate bars to represent categories.

3. Pie charts
Use sectors of a circle to represent proportions.

4. Histograms
Use adjacent rectangles to represent grouped continuous data.

5. Frequency polygons
Use connected points to represent frequencies.

6. Line graphs
Show changes over time or another ordered variable.

PIE CHART ANGLE

Sector angle = (Category frequency/Total frequency) × 360°

BAR CHARTS AND HISTOGRAMS

A bar chart commonly displays categorical or discrete data with spaces between bars.

A histogram displays grouped continuous data using adjacent bars.

IMPORTANCE OF DATA PRESENTATION
- Makes information easier to understand.
- Helps identify patterns.
- Supports comparison.
- Communicates findings effectively.

SUMMARY
Tables and graphical methods help organize and communicate data. The appropriate presentation method depends on the type and purpose of the data.
`
},
{
  id: "sta111-03",
  course: "STA 111",
  title: "Measures of Central Tendency",
  description: "Study mean, median and mode with worked examples.",
  type: "Premium",
  content: `
CENTRAL TENDENCY

Measures of central tendency describe the centre or typical value of a dataset.

The main measures are:
- Mean.
- Median.
- Mode.

ARITHMETIC MEAN

The arithmetic mean is the sum of observations divided by the number of observations.

Mean = Σx/n

Where:
Σx = sum of observations.
n = number of observations.

WORKED EXAMPLE

Data: 2, 4, 6, 8, 10.

Mean = (2 + 4 + 6 + 8 + 10)/5

Mean = 30/5 = 6.

MEDIAN

The median is the middle value when data are arranged in ascending or descending order.

For an odd number of observations, the middle value is selected.

For an even number, the median is the average of the two middle values.

MODE

The mode is the value that occurs most frequently.

A dataset may be:
- Unimodal.
- Bimodal.
- Multimodal.
- Without a mode.

WEIGHTED MEAN

Weighted mean = Σwx/Σw

Where:
x = observation.
w = corresponding weight.

CHOOSING A MEASURE
- Mean uses all numerical observations but can be affected by extreme values.
- Median is useful for skewed distributions.
- Mode identifies the most frequent value and can be used for categorical data.

SUMMARY
Mean, median and mode are important measures used to describe the central position of a dataset.
`
},
{
  id: "sta111-04",
  course: "STA 111",
  title: "Measures of Dispersion and Variability",
  description: "Understand range, variance, standard deviation and quartiles.",
  type: "Premium",
  content: `
MEASURES OF DISPERSION

Dispersion describes how spread out or variable a dataset is.

RANGE

Range = Maximum value - Minimum value.

VARIANCE

Variance measures the average squared deviation from the mean.

For a population:

σ² = Σ(x - μ)²/N

For a sample:

s² = Σ(x - x̄)²/(n - 1)

Where:
μ = population mean.
x̄ = sample mean.
N = population size.
n = sample size.

STANDARD DEVIATION

Standard deviation is the positive square root of variance.

Population standard deviation:

σ = √σ²

Sample standard deviation:

s = √s²

QUARTILES

Quartiles divide an ordered dataset into four approximately equal parts.

- Q1: First quartile.
- Q2: Second quartile or median.
- Q3: Third quartile.

INTERQUARTILE RANGE

IQR = Q3 - Q1

COEFFICIENT OF VARIATION

CV = (Standard deviation/Mean) × 100%

It expresses relative variability as a percentage when the mean is suitable for this comparison.

IMPORTANCE OF DISPERSION
- Measures consistency.
- Compares variability.
- Helps identify unusual values.
- Supports risk analysis.
- Complements measures of central tendency.

SUMMARY
Measures of dispersion describe the spread of observations and provide information that averages alone cannot show.
`
},
{
  id: "sta111-05",
  course: "STA 111",
  title: "Skewness, Kurtosis and Statistical Interpretation",
  description: "Explore distribution shapes and interpretation of descriptive statistics.",
  type: "Premium",
  content: `
DISTRIBUTIONS

A distribution describes how values of a variable are spread across possible observations.

SYMMETRICAL DISTRIBUTION

A symmetrical distribution has approximately balanced sides around its centre.

In a perfectly symmetrical unimodal distribution, the mean, median and mode coincide.

SKEWNESS

Skewness describes the asymmetry of a distribution.

1. Positive skewness
The distribution has a longer right tail.

2. Negative skewness
The distribution has a longer left tail.

3. Zero skewness
Indicates symmetry in the third standardized moment, though zero skewness alone does not guarantee a perfectly symmetrical distribution.

KURTOSIS

Kurtosis describes aspects of the tail behaviour of a distribution.

Common descriptions include:

- Mesokurtic: Similar kurtosis to the normal distribution.
- Leptokurtic: Higher kurtosis.
- Platykurtic: Lower kurtosis.

NORMAL DISTRIBUTION

A normal distribution is a symmetrical, bell-shaped probability distribution.

Its mean, median and mode are equal.

THE EMPIRICAL RULE

For an approximately normal distribution:
- About 68% of observations fall within one standard deviation of the mean.
- About 95% fall within two standard deviations.
- About 99.7% fall within three standard deviations.

INTERPRETING STATISTICS

When interpreting a dataset:
1. Identify the type of data.
2. Examine its central tendency.
3. Examine its dispersion.
4. Study its distribution shape.
5. Identify unusual observations.
6. Present conclusions in context.

SUMMARY
Skewness and kurtosis describe distribution characteristics. Together with measures of central tendency and dispersion, they provide a fuller understanding of data.
`
},

// 4. AGG 102 — Introduction to Agriculture I

{
  id: "agg102-01",
  course: "AGG 102",
  title: "Introduction to Agriculture and Its Importance",
  description: "Understand agriculture, its branches and contribution to society.",
  type: "Free",
  content: `
INTRODUCTION TO AGRICULTURE

Agriculture is the science, art and practice of cultivating crops and rearing animals for food, raw materials and other useful products.

BRANCHES OF AGRICULTURE

1. Crop production
The cultivation of crops for food, fibre and other uses.

2. Animal production
The breeding and management of farm animals.

3. Soil science
The study of soil properties and management.

4. Agricultural economics
The study of economic principles applied to agriculture.

5. Agricultural engineering
The application of engineering principles to agricultural activities.

6. Agricultural extension
The process of educating farmers and sharing improved agricultural practices.

IMPORTANCE OF AGRICULTURE
- Provides food.
- Creates employment.
- Supplies raw materials to industries.
- Generates income.
- Supports exports.
- Contributes to national development.
- Provides animal feed.

TYPES OF AGRICULTURE

Subsistence agriculture:
Production mainly for the farmer's household.

Commercial agriculture:
Production mainly for sale and profit.

Mixed farming:
Growing crops and rearing animals on the same farm.

Plantation agriculture:
Large-scale cultivation of particular crops, often for commercial purposes.

SUMMARY
Agriculture is essential for food security, employment, industrial development and economic growth.
`
},
{
  id: "agg102-02",
  course: "AGG 102",
  title: "Types of Farming Systems and Agricultural Practices",
  description: "Study common farming systems and their characteristics.",
  type: "Free",
  content: `
FARMING SYSTEMS

A farming system is the way agricultural resources and activities are organized on a farm.

COMMON FARMING SYSTEMS

1. Subsistence farming
Production mainly to meet household needs.

2. Commercial farming
Production mainly for sale.

3. Mixed farming
Crop and livestock production on the same farm.

4. Arable farming
The cultivation of field crops.

5. Pastoral farming
The rearing and management of grazing animals.

6. Plantation farming
Large-scale cultivation of selected crops.

7. Intensive farming
High levels of inputs and management are used on a given area of land.

8. Extensive farming
Production uses relatively large areas of land with lower input intensity per unit area.

AGRICULTURAL PRACTICES

Land preparation:
Preparing the soil for planting.

Planting:
Putting seeds or planting materials into the soil.

Weeding:
Removing unwanted plants.

Fertilizer application:
Supplying nutrients to crops.

Pest control:
Managing organisms that damage crops or livestock.

Harvesting:
Collecting mature crops.

Post-harvest handling:
Cleaning, sorting, processing and storing produce.

FACTORS AFFECTING FARMING SYSTEMS
- Climate.
- Soil type.
- Availability of land.
- Labour.
- Capital.
- Technology.
- Market demand.

SUMMARY
Farming systems differ according to production objectives, available resources, technology and environmental conditions.
`
},
{
  id: "agg102-03",
  course: "AGG 102",
  title: "Soil Formation, Classification and Properties",
  description: "Understand how soil forms and its physical and chemical properties.",
  type: "Premium",
  content: `
INTRODUCTION TO SOIL

Soil is the upper layer of the earth's surface that supports plant growth and contains mineral particles, organic matter, water, air and living organisms.

SOIL FORMATION

Soil develops through the weathering of rocks and the accumulation of organic materials over time.

FACTORS OF SOIL FORMATION
- Parent material.
- Climate.
- Organisms.
- Relief or topography.
- Time.

SOIL PROFILE

A soil profile is a vertical section showing the different soil horizons.

Common horizons include:
- O horizon: Organic material.
- A horizon: Topsoil.
- B horizon: Subsoil.
- C horizon: Weathered parent material.
- R horizon: Consolidated bedrock.

SOIL TEXTURE

Soil texture depends on the relative proportions of sand, silt and clay.

Sandy soil:
- Large particles.
- Good drainage.
- Low water retention.

Clay soil:
- Very fine particles.
- High water retention.
- May have poor drainage.

Loamy soil:
- A balanced mixture of sand, silt and clay.
- Often suitable for many agricultural crops.

SOIL STRUCTURE

Soil structure describes how soil particles are arranged into aggregates.

SOIL FERTILITY

Soil fertility refers to the ability of soil to supply essential nutrients to plants.

FACTORS AFFECTING FERTILITY
- Organic matter.
- Soil pH.
- Nutrient availability.
- Soil structure.
- Water supply.

SUMMARY
Soil properties influence plant growth, drainage, aeration and nutrient availability. Understanding soil helps farmers select appropriate management practices.
`
},
{
  id: "agg102-04",
  course: "AGG 102",
  title: "Crop Production, Plant Nutrition and Fertilizers",
  description: "Study crop growth, essential nutrients and fertilizer management.",
  type: "Premium",
  content: `
CROP PRODUCTION

Crop production involves growing plants for food, animal feed, fibre, medicine and industrial raw materials.

FACTORS AFFECTING CROP GROWTH
- Light.
- Temperature.
- Water.
- Soil.
- Nutrients.
- Plant genetics.
- Pest and disease pressure.

PLANT NUTRIENTS

Plants require essential nutrients for normal growth and development.

PRIMARY MACRONUTRIENTS
- Nitrogen (N).
- Phosphorus (P).
- Potassium (K).

OTHER IMPORTANT NUTRIENTS

Secondary macronutrients include calcium, magnesium and sulphur.

Micronutrients include iron, zinc, manganese, copper, boron, molybdenum, chlorine and nickel.

FUNCTIONS OF MAJOR NUTRIENTS

Nitrogen:
Supports leaf growth and the formation of proteins.

Phosphorus:
Supports energy transfer, root development and reproductive growth.

Potassium:
Supports enzyme activity, water regulation and general plant health.

FERTILIZERS

Fertilizers are materials added to soil or plants to supply nutrients.

TYPES OF FERTILIZERS

Organic fertilizers:
Examples include compost and well-decomposed animal manure.

Inorganic fertilizers:
Manufactured or mined materials that supply plant nutrients.

METHODS OF FERTILIZER APPLICATION
- Broadcasting.
- Band placement.
- Side dressing.
- Foliar application.

CROP ROTATION

Crop rotation involves growing different crops in a planned sequence on the same land over time.

It can help manage pests, diseases and soil fertility.

SUMMARY
Successful crop production requires suitable environmental conditions, healthy soil and balanced nutrient management.
`
},
{
  id: "agg102-05",
  course: "AGG 102",
  title: "Agricultural Pests, Diseases and Farm Management",
  description: "Understand crop protection, pest management and farm organization.",
  type: "Premium",
  content: `
AGRICULTURAL PESTS

Agricultural pests are organisms that damage crops or livestock and reduce production.

EXAMPLES OF CROP PESTS
- Grasshoppers.
- Aphids.
- Stem borers.
- Rodents.
- Weevils.
- Termites.

PLANT DISEASES

Plant diseases are conditions that interfere with normal plant growth and development.

COMMON CAUSES
- Fungi.
- Bacteria.
- Viruses.
- Nematodes.
- Environmental stress.

SYMPTOMS OF PLANT DISEASES
- Leaf spots.
- Wilting.
- Yellowing.
- Root rot.
- Stunted growth.
- Unusual growths.

PEST AND DISEASE MANAGEMENT

1. Cultural control
Practices such as crop rotation, sanitation and proper spacing.

2. Biological control
Using natural enemies to manage pests.

3. Mechanical control
Physical removal or exclusion of pests.

4. Chemical control
Using approved pesticides according to label instructions and safety requirements.

5. Integrated Pest Management (IPM)
Combining suitable methods to manage pests while reducing unnecessary risks.

FARM MANAGEMENT

Farm management involves planning, organizing and controlling farm resources and activities.

FARM RECORDS
- Production records.
- Sales records.
- Purchase records.
- Labour records.
- Inventory records.
- Financial records.

IMPORTANCE OF FARM RECORDS
- Supports decision-making.
- Tracks farm performance.
- Helps control costs.
- Assists future planning.
- Supports accountability.

SUSTAINABLE AGRICULTURE

Sustainable agriculture seeks to maintain productivity while protecting soil, water, biodiversity and the long-term ability of future generations to meet their needs.

SUMMARY
Good farm management combines crop protection, proper records, responsible resource use and sustainable agricultural practices.
`
},

// 5. CHM 142 — General Chemistry II

{
  id: "chm142-01",
  course: "CHM 142",
  title: "Chemical Reactions and Types of Chemical Reactions",
  description: "Learn how chemical reactions occur and how they are classified.",
  type: "Free",
  content: `
CHEMICAL REACTIONS

A chemical reaction is a process in which one or more substances are transformed into new substances.

Reactants are the starting materials.

Products are the substances formed.

TYPES OF CHEMICAL REACTIONS

1. Combination reaction
Two or more substances combine to form one product.

Example:
2Mg + O2 → 2MgO

2. Decomposition reaction
One compound breaks down into simpler substances.

Example:
CaCO3 → CaO + CO2

3. Displacement reaction
One element replaces another element in a compound.

Example:
Zn + CuSO4 → ZnSO4 + Cu

4. Double displacement reaction
Ions exchange between two compounds.

Example:
AgNO3 + NaCl → AgCl + NaNO3

5. Combustion reaction
A substance reacts with oxygen, usually releasing energy.

Example:
CH4 + 2O2 → CO2 + 2H2O

BALANCING EQUATIONS

Chemical equations must be balanced to obey the law of conservation of mass.

REACTION CONDITIONS

Some reactions require:
- Heat.
- Light.
- Catalysts.
- Electricity.
- Specific pressure or temperature conditions.

SUMMARY
Chemical reactions involve the conversion of reactants into products. Classifying reactions helps explain how substances interact.
`
},
{
  id: "chm142-02",
  course: "CHM 142",
  title: "Acids, Bases, Salts and Chemical Equilibrium",
  description: "Understand acid-base reactions, salt formation and equilibrium.",
  type: "Free",
  content: `
ACIDS

An acid is a substance that donates protons under the Brønsted-Lowry definition.

Examples:
- Hydrochloric acid (HCl).
- Sulphuric acid (H2SO4).
- Nitric acid (HNO3).

BASES

A base is a proton acceptor under the Brønsted-Lowry definition.

Examples:
- Sodium hydroxide (NaOH).
- Potassium hydroxide (KOH).
- Ammonia (NH3).

SALTS

A salt is an ionic compound that may be formed through acid-base neutralization.

NEUTRALIZATION

Acid + Base → Salt + Water

Example:

HCl + NaOH → NaCl + H2O

pH SCALE

pH = -log10[H+]

At 25°C in dilute aqueous solutions:
- pH below 7: Acidic.
- pH equal to 7: Neutral.
- pH above 7: Basic.

CHEMICAL EQUILIBRIUM

Chemical equilibrium occurs in a reversible reaction when the forward and reverse reaction rates are equal.

At equilibrium, concentrations remain constant over time under fixed conditions.

LE CHATELIER'S PRINCIPLE

When a system at equilibrium is disturbed, the system shifts in a direction that tends to oppose the disturbance.

Factors affecting equilibrium include:
- Concentration.
- Pressure for gaseous systems.
- Temperature.

A catalyst changes the rate at which equilibrium is reached but does not change the equilibrium constant.

SUMMARY
Acids and bases participate in neutralization reactions. Chemical equilibrium describes the balance between forward and reverse reactions.
`
},
{
  id: "chm142-03",
  course: "CHM 142",
  title: "Chemical Kinetics and Reaction Rates",
  description: "Study reaction rates, rate laws, activation energy and catalysts.",
  type: "Premium",
  content: `
CHEMICAL KINETICS

Chemical kinetics is the branch of chemistry that studies reaction rates and the factors that influence them.

REACTION RATE

Reaction rate measures how quickly reactants are consumed or products are formed.

For a reaction:

A → B

Rate may be expressed as:

Rate = -Δ[A]/Δt

or

Rate = Δ[B]/Δt

The negative sign for reactants indicates that their concentrations decrease.

FACTORS AFFECTING REACTION RATE
- Concentration.
- Temperature.
- Pressure for gaseous reactions.
- Surface area.
- Catalysts.
- Nature of reactants.

COLLISION THEORY

Collision theory explains that reactions occur when particles collide with sufficient energy and suitable orientation.

ACTIVATION ENERGY

Activation energy is the minimum energy required for a reaction to occur through a particular pathway.

CATALYSTS

A catalyst increases reaction rate by providing an alternative pathway with lower activation energy.

A catalyst is regenerated during the overall reaction and does not change the equilibrium position.

RATE LAW

For a reaction, a rate law may be written as:

Rate = k[A]^m[B]^n

Where:
k = rate constant.
[A] and [B] = reactant concentrations.
m and n = experimentally determined reaction orders.

TEMPERATURE AND RATE

Increasing temperature generally increases reaction rates because a greater proportion of particles have sufficient energy to overcome activation energy.

SUMMARY
Chemical kinetics explains how quickly reactions occur and how factors such as temperature, concentration and catalysts influence reaction rates.
`
},
{
  id: "chm142-04",
  course: "CHM 142",
  title: "Thermochemistry and Enthalpy Changes",
  description: "Understand heat changes in chemical reactions and calorimetry.",
  type: "Premium",
  content: `
THERMOCHEMISTRY

Thermochemistry is the study of heat energy changes associated with chemical reactions and physical processes.

SYSTEM AND SURROUNDINGS

The system is the part of the universe being studied.

The surroundings are everything outside the system.

EXOTHERMIC REACTIONS

An exothermic reaction releases heat to the surroundings.

For an exothermic reaction:

ΔH < 0

ENDOTHERMIC REACTIONS

An endothermic reaction absorbs heat from the surroundings.

For an endothermic reaction:

ΔH > 0

ENTHALPY

Enthalpy is a thermodynamic state function commonly used to describe heat changes at constant pressure.

Enthalpy change:

ΔH = Hproducts - Hreactants

CALORIMETRY

Calorimetry measures heat transferred during a physical or chemical process.

The heat gained or lost by a substance can be calculated using:

q = mcΔT

Where:
q = heat transferred.
m = mass.
c = specific heat capacity.
ΔT = temperature change.

HESS'S LAW

Hess's law states that the total enthalpy change for a reaction is independent of the route taken, provided the initial and final states are the same.

BOND ENTHALPY

Bond enthalpy is the energy required to break a specified chemical bond in gaseous species.

An approximate reaction enthalpy can be calculated using:

ΔH ≈ Σ bond enthalpies broken - Σ bond enthalpies formed

APPLICATIONS
- Fuel analysis.
- Industrial chemical processes.
- Food energy calculations.
- Chemical manufacturing.
- Energy efficiency studies.

SUMMARY
Thermochemistry explains heat changes in chemical processes. Enthalpy, calorimetry and Hess's law are important tools for analysing energy changes.
`
},
{
  id: "chm142-05",
  course: "CHM 142",
  title: "Electrochemistry, Redox Reactions and Electrochemical Cells",
  description: "Explore oxidation-reduction reactions, electrolysis and cell potentials.",
  type: "Premium",
  content: `
ELECTROCHEMISTRY

Electrochemistry studies the relationship between chemical reactions and electrical energy.

OXIDATION AND REDUCTION

Oxidation is the loss of electrons or an increase in oxidation number.

Reduction is the gain of electrons or a decrease in oxidation number.

REDOX REACTIONS

A redox reaction involves oxidation and reduction occurring together.

OXIDIZING AGENT

An oxidizing agent causes another substance to be oxidized and is itself reduced.

REDUCING AGENT

A reducing agent causes another substance to be reduced and is itself oxidized.

ELECTROCHEMICAL CELLS

An electrochemical cell is a device involving redox reactions and the transfer of electrical energy.

GALVANIC OR VOLTAIC CELL

A galvanic cell converts chemical energy from a spontaneous redox reaction into electrical energy.

ELECTROLYTIC CELL

An electrolytic cell uses an external electrical supply to drive a non-spontaneous chemical reaction.

ELECTRODES

Anode:
The electrode where oxidation occurs.

Cathode:
The electrode where reduction occurs.

This definition applies to both galvanic and electrolytic cells.

CELL POTENTIAL

For standard conditions:

E°cell = E°cathode - E°anode

A positive standard cell potential indicates a spontaneous cell reaction under standard conditions.

ELECTROLYSIS

Electrolysis uses electrical energy to bring about a chemical change.

FARADAY'S LAWS

The amount of substance produced during electrolysis depends on the quantity of electric charge passed through the electrolyte.

APPLICATIONS
- Batteries.
- Metal plating.
- Metal extraction.
- Corrosion prevention.
- Industrial chemical production.

SUMMARY
Electrochemistry connects chemical reactions with electricity. Redox processes form the basis of batteries, electrolysis and many industrial applications.
`
},
  {
    id: "bio101-01",
    course: "BIO 101",
    title: "Introduction to Biology and Characteristics of Life",
    description: "General Biology I: Introduction to Biology and Characteristics of Life.",
    type: "Free",
    content: "Biology is the scientific study of living organisms and their interactions with the environment. It examines the structure, functions, growth, origin, evolution and distribution of life.\n\nCHARACTERISTICS OF LIVING THINGS\nLiving organisms show cellular organisation, nutrition, respiration, movement, growth, reproduction, excretion, sensitivity and adaptation. Not every characteristic is equally obvious in every organism, but together they distinguish living systems from non-living matter.\n\nLEVELS OF ORGANISATION\nAtoms and molecules form organelles; organelles make up cells; similar cells form tissues; tissues form organs; organs work together in systems; systems make up an organism. Organisms may form populations, communities and ecosystems.\n\nBRANCHES OF BIOLOGY\nBotany studies plants, zoology studies animals, microbiology studies microscopic organisms, genetics studies heredity, and ecology studies relationships between organisms and their environment.\n\nIMPORTANCE\nBiology supports medicine, agriculture, biotechnology, conservation, public health and environmental management."
  },
  {
    id: "bio101-02",
    course: "BIO 101",
    title: "Cell Structure and Organisation",
    description: "General Biology I: Cell Structure and Organisation.",
    type: "Free",
    content: "THE CELL\nThe cell is the basic structural and functional unit of life. Organisms may be unicellular, consisting of one cell, or multicellular, consisting of many specialised cells.\n\nCELL THEORY\nAll living organisms are made of cells; the cell is the basic unit of life; and new cells arise from pre-existing cells.\n\nPROKARYOTIC AND EUKARYOTIC CELLS\nProkaryotic cells lack a membrane-bound nucleus and typical membrane-bound organelles. Eukaryotic cells possess a nucleus and specialised organelles. Bacteria are prokaryotic; plants, animals, fungi and protists are eukaryotic.\n\nMAJOR ORGANELLES\nThe nucleus stores genetic information; mitochondria release usable energy through cellular respiration; ribosomes make proteins; the endoplasmic reticulum and Golgi apparatus process and transport materials; lysosomes digest substances; chloroplasts carry out photosynthesis in plants.\n\nPLANT AND ANIMAL CELLS\nPlant cells usually have a cellulose cell wall, chloroplasts and a large central vacuole. Animal cells lack a cell wall and chloroplasts and often have smaller vacuoles."
  },
  {
    id: "bio101-03",
    course: "BIO 101",
    title: "Biological Molecules and Enzymes",
    description: "General Biology I: Biological Molecules and Enzymes.",
    type: "Premium",
    content: "BIOMOLECULES\nLiving cells contain carbohydrates, lipids, proteins, nucleic acids, water and mineral salts. These substances provide energy, build structures, regulate reactions and store hereditary information.\n\nCARBOHYDRATES\nCarbohydrates contain carbon, hydrogen and oxygen. Monosaccharides are simple sugars; disaccharides contain two sugar units; polysaccharides include starch, glycogen and cellulose. They function mainly in energy supply and storage, while cellulose provides plant cell-wall structure.\n\nLIPIDS\nLipids include fats, oils, phospholipids and steroids. They store energy, provide insulation and form important parts of cell membranes.\n\nPROTEINS\nProteins are polymers of amino acids. They function as enzymes, structural materials, transporters, antibodies and hormones. Their shape is important to their function.\n\nNUCLEIC ACIDS\nDNA stores hereditary information; RNA participates in gene expression and protein synthesis.\n\nENZYMES\nEnzymes are biological catalysts that lower activation energy. Their activity is affected by temperature, pH, substrate concentration and enzyme concentration. Extreme conditions may denature an enzyme and alter its active site."
  },
  {
    id: "bio101-04",
    course: "BIO 101",
    title: "Nutrition and Transport in Organisms",
    description: "General Biology I: Nutrition and Transport in Organisms.",
    type: "Premium",
    content: "NUTRITION\nNutrition is the process by which organisms obtain and use nutrients. Autotrophs manufacture organic food, commonly by photosynthesis, while heterotrophs obtain food from other organisms or organic matter.\n\nPHOTOSYNTHESIS\nGreen plants use light energy, chlorophyll, carbon dioxide and water to produce carbohydrates and release oxygen. Light intensity, carbon dioxide concentration, temperature and water availability influence the rate.\n\nHETEROTROPHIC NUTRITION\nAnimals obtain food by ingestion and digest it into absorbable substances. Saprotrophs obtain nutrients from dead organic matter, while parasites obtain nutrients from living hosts.\n\nTRANSPORT IN PLANTS\nXylem transports water and mineral salts, mainly from roots to leaves. Phloem transports sugars and other organic substances between sources and sinks. Transpiration contributes to the movement of water through plants.\n\nTRANSPORT IN ANIMALS\nThe circulatory system transports oxygen, nutrients, hormones and waste products. In humans, the heart pumps blood through blood vessels; blood contains plasma, red cells, white cells and platelets."
  },
  {
    id: "bio101-05",
    course: "BIO 101",
    title: "Ecology, Evolution and Biodiversity",
    description: "General Biology I: Ecology, Evolution and Biodiversity.",
    type: "Premium",
    content: "ECOLOGY\nEcology studies relationships among organisms and between organisms and their physical environment. An ecosystem includes living communities and non-living factors such as light, water, soil and temperature.\n\nPOPULATIONS AND COMMUNITIES\nA population consists of members of one species in an area. A community consists of interacting populations of different species. Habitat is where an organism lives; niche describes its ecological role.\n\nFOOD CHAINS AND WEBS\nA food chain shows a feeding pathway from producers to consumers. Food webs connect several food chains. Energy flows through trophic levels and some energy is lost as heat at each transfer.\n\nNUTRIENT CYCLES\nWater, carbon and nitrogen cycle through organisms and the environment. Decomposers return nutrients to ecosystems.\n\nEVOLUTION AND BIODIVERSITY\nEvolution is change in inherited characteristics of populations over generations. Natural selection occurs when heritable variations affect survival and reproduction. Biodiversity includes genetic, species and ecosystem diversity and is supported by conservation and sustainable resource use."
  },
  {
    id: "cos101-01",
    course: "COS 101",
    title: "Introduction to Computers and Computer Science",
    description: "Introduction to Computer Science: Introduction to Computers and Computer Science.",
    type: "Free",
    content: "COMPUTER SCIENCE\nComputer science is the study of computation, algorithms, data and the design of computer systems. It includes both theoretical foundations and practical applications.\n\nWHAT IS A COMPUTER?\nA computer is an electronic device that accepts data, processes it according to instructions, stores information and produces output.\n\nBASIC OPERATIONS\nInput supplies data; processing transforms it; output presents results; storage retains data and programs for later use.\n\nTYPES OF COMPUTERS\nComputers may be classified by size and purpose, including personal computers, workstations, servers, mainframes, supercomputers and embedded systems.\n\nAPPLICATIONS\nComputers are used in education, banking, communication, healthcare, engineering, research, government and entertainment. Their effective use requires attention to accuracy, security, privacy and responsible conduct."
  },
  {
    id: "cos101-02",
    course: "COS 101",
    title: "Computer Hardware, Software and Data",
    description: "Introduction to Computer Science: Computer Hardware, Software and Data.",
    type: "Free",
    content: "HARDWARE\nHardware refers to the physical components of a computer. Input devices include keyboards, mice and scanners. Output devices include monitors, printers and speakers. The processor executes instructions, while memory and storage hold data.\n\nCPU\nThe central processing unit contains the control unit, arithmetic and logic unit, and registers. It fetches, decodes and executes instructions.\n\nMEMORY AND STORAGE\nRAM is temporary working memory and normally loses its contents when power is removed. ROM and firmware retain essential instructions. Secondary storage includes solid-state drives, hard disks and removable storage.\n\nSOFTWARE\nSystem software manages hardware and provides a platform for applications. Operating systems, device drivers and utilities are examples. Application software helps users perform tasks such as writing, calculation and communication.\n\nDATA AND INFORMATION\nData are raw facts; information is data processed into a useful form. Data quality depends on accuracy, completeness, consistency and relevance."
  },
  {
    id: "cos101-03",
    course: "COS 101",
    title: "Algorithms, Flowcharts and Programming Concepts",
    description: "Introduction to Computer Science: Algorithms, Flowcharts and Programming Concepts.",
    type: "Premium",
    content: "ALGORITHMS\nAn algorithm is a finite, ordered set of unambiguous steps for solving a problem. A good algorithm has clearly defined input, output, effective steps and a termination condition.\n\nPROBLEM SOLVING\nA common process is to understand the problem, identify inputs and outputs, design a solution, represent it, implement it, test it and maintain it.\n\nPSEUDOCODE\nPseudocode expresses program logic in structured language without strict programming syntax. It commonly uses sequence, selection and iteration.\n\nFLOWCHARTS\nA flowchart represents program logic using symbols. An oval commonly represents start or end, a rectangle a process, a parallelogram input or output, and a diamond a decision. Arrows show flow.\n\nPROGRAMMING\nA program is a set of instructions written in a programming language. Variables store values, expressions perform calculations, conditions guide decisions and loops repeat instructions. Testing helps identify logic and syntax errors."
  },
  {
    id: "cos101-04",
    course: "COS 101",
    title: "Computer Systems, Operating Systems and Networks",
    description: "Introduction to Computer Science: Computer Systems, Operating Systems and Networks.",
    type: "Premium",
    content: "COMPUTER SYSTEMS\nA computer system combines hardware, software, data, people and procedures. System performance depends on how these components work together.\n\nOPERATING SYSTEM\nAn operating system manages processor time, memory, files, devices, security and user interaction. Examples include Windows, Linux, macOS, Android and iOS.\n\nNETWORKS\nA computer network connects devices so they can communicate and share resources. A LAN covers a limited area; a WAN spans larger geographical areas. The internet is a global network of interconnected networks.\n\nNETWORK DEVICES\nSwitches connect devices within a local network; routers forward traffic between networks; access points provide wireless connectivity; modems connect to an internet service.\n\nPROTOCOLS\nProtocols define communication rules. TCP supports reliable transport, IP addresses and routes packets, and HTTP/HTTPS supports web communication. Network security uses authentication, encryption, updates and access controls."
  },
  {
    id: "cos101-05",
    course: "COS 101",
    title: "Computer Ethics, Security and Emerging Technologies",
    description: "Introduction to Computer Science: Computer Ethics, Security and Emerging Technologies.",
    type: "Premium",
    content: "COMPUTER ETHICS\nComputer ethics concerns responsible use of digital systems. Important issues include privacy, intellectual property, accuracy, accessibility, cyberbullying, plagiarism and the digital divide.\n\nSECURITY THREATS\nMalware includes viruses, worms, ransomware and spyware. Phishing attempts to trick users into revealing sensitive information. Weak passwords and unpatched software increase risk.\n\nPROTECTION\nUse unique strong passwords, multifactor authentication, software updates, reputable security tools, backups and cautious handling of links and attachments. Share personal information only when necessary.\n\nEMERGING TECHNOLOGIES\nArtificial intelligence, cloud computing, internet of things, robotics, big data and virtual reality are changing work and society. Each offers benefits but raises questions about safety, fairness, privacy, employment and accountability.\n\nRESPONSIBLE PRACTICE\nRespect licences and copyright, cite sources, protect credentials, verify information and consider the social effects of technology."
  },
  {
    id: "agg112-01",
    course: "AGG 112",
    title: "Soil Formation, Types and Properties",
    description: "Introduction to Agriculture II: Soil Formation, Types and Properties.",
    type: "Free",
    content: "SOIL\nSoil is a natural body made of mineral particles, organic matter, water, air and living organisms. It supports plant growth and provides habitat for many organisms.\n\nSOIL FORMATION\nSoil develops through weathering of parent material and the addition and decomposition of organic matter. Climate, organisms, relief, parent material and time influence soil formation.\n\nSOIL PROPERTIES\nTexture describes the relative proportions of sand, silt and clay. Structure describes how particles form aggregates. Other important properties include depth, colour, porosity, drainage and pH.\n\nSOIL TYPES\nSandy soils drain quickly but may retain little water; clay soils retain more water but may drain poorly; loamy soils have a balanced mixture and are often suitable for cultivation.\n\nIMPORTANCE\nSoil anchors plants, stores water and nutrients, supports organisms and contributes to food production."
  },
  {
    id: "agg112-02",
    course: "AGG 112",
    title: "Soil Fertility, Nutrients and Fertilizers",
    description: "Introduction to Agriculture II: Soil Fertility, Nutrients and Fertilizers.",
    type: "Free",
    content: "SOIL FERTILITY\nSoil fertility is the ability of soil to supply essential nutrients in forms and amounts that support plant growth. Fertility depends on nutrient availability, soil pH, organic matter, moisture and biological activity.\n\nPLANT NUTRIENTS\nPrimary macronutrients are nitrogen, phosphorus and potassium. Calcium, magnesium and sulphur are secondary macronutrients. Micronutrients such as iron, zinc, boron and copper are needed in smaller quantities.\n\nFERTILIZERS\nOrganic fertilizers include compost and animal manure. Inorganic fertilizers supply nutrients in manufactured or mined forms. Apply fertilizers according to crop needs and recommended rates.\n\nNUTRIENT DEFICIENCY\nDeficiency may cause poor growth, yellowing, weak roots, reduced flowering or low yield. Symptoms vary by nutrient and crop.\n\nSOIL MANAGEMENT\nUse soil testing, organic matter, crop rotation, appropriate liming and balanced fertilizer application to maintain fertility and reduce nutrient losses."
  },
  {
    id: "agg112-03",
    course: "AGG 112",
    title: "Crop Production and Cultural Practices",
    description: "Introduction to Agriculture II: Crop Production and Cultural Practices.",
    type: "Premium",
    content: "CROP PRODUCTION\nCrop production involves selecting suitable crops and managing land, seed, water, nutrients, pests and harvesting to obtain useful yields.\n\nLAND PREPARATION\nLand preparation may include clearing, tillage, ridging and making planting beds. Practices should protect soil structure and reduce erosion.\n\nPLANTING\nUse healthy seeds or planting materials, suitable spacing, correct planting depth and an appropriate planting season. Methods include broadcasting, drilling, dibbling and transplanting.\n\nCULTURAL PRACTICES\nWeeding reduces competition; thinning adjusts plant population; mulching conserves moisture; irrigation supplies water; staking supports plants; pruning removes selected plant parts.\n\nHARVEST AND POST-HARVEST\nHarvest at suitable maturity. Clean, sort, grade, dry and store produce appropriately to reduce losses and maintain quality."
  },
  {
    id: "agg112-04",
    course: "AGG 112",
    title: "Farm Animals, Housing and Management",
    description: "Introduction to Agriculture II: Farm Animals, Housing and Management.",
    type: "Premium",
    content: "LIVESTOCK\nLivestock production involves rearing animals for food, income, manure, labour and other products. Common farm animals include cattle, sheep, goats, pigs and poultry.\n\nANIMAL MANAGEMENT\nGood management provides balanced feed, clean water, suitable housing, hygiene, health care and careful handling. Different species and production stages have different needs.\n\nHOUSING\nAnimal houses should provide adequate space, ventilation, drainage, protection from weather and predators, and easy cleaning. Overcrowding increases stress and disease risk.\n\nFEEDING\nRations supply energy, protein, minerals, vitamins and water. Feed quality and quantity influence growth, reproduction and production.\n\nHEALTH\nPreventive measures include sanitation, vaccination where recommended, quarantine of new or sick animals, parasite control and veterinary attention. Keep farm records of feeding, breeding, treatment and production."
  },
  {
    id: "agg112-05",
    course: "AGG 112",
    title: "Agricultural Pests, Diseases and Farm Safety",
    description: "Introduction to Agriculture II: Agricultural Pests, Diseases and Farm Safety.",
    type: "Premium",
    content: "PESTS AND DISEASES\nCrop pests damage plants directly or transmit diseases. Diseases may be caused by fungi, bacteria, viruses, nematodes and other agents. Correct identification is important before choosing a control method.\n\nPEST MANAGEMENT\nIntegrated pest management combines monitoring, cultural practices, resistant varieties, biological control and carefully selected pesticides when necessary. Follow product labels and safety instructions.\n\nDISEASE PREVENTION\nUse healthy planting materials, crop rotation, field sanitation, proper spacing and resistant varieties. Remove and dispose of infected material safely where recommended.\n\nFARM SAFETY\nWear appropriate protective clothing, maintain tools, store chemicals securely, keep children away from hazardous areas and observe safe machinery procedures.\n\nSUSTAINABLE AGRICULTURE\nConserve soil and water, reduce pollution, protect beneficial organisms and use farm inputs efficiently to maintain productivity over time."
  },
  {
    id: "bio102-01",
    course: "BIO 102",
    title: "Classification and Diversity of Living Organisms",
    description: "General Biology II: Classification and Diversity of Living Organisms.",
    type: "Free",
    content: "BIOLOGICAL CLASSIFICATION\nClassification organises organisms into groups based on shared characteristics and evolutionary relationships. It supports identification, communication and the study of biodiversity.\n\nTAXONOMIC HIERARCHY\nCommon ranks are domain, kingdom, phylum, class, order, family, genus and species. A species is commonly treated as a group of organisms capable of interbreeding and producing fertile offspring, although definitions vary for some organisms.\n\nBINOMIAL NOMENCLATURE\nEach scientific name has two parts: genus and specific epithet. The genus begins with a capital letter and the specific epithet with a lowercase letter; both are italicised when typed.\n\nMAJOR GROUPS\nLiving organisms include bacteria, archaea and eukaryotes. Eukaryotic groups include protists, fungi, plants and animals. Each group contains wide diversity.\n\nIMPORTANCE\nClassification helps identify organisms, understand relationships, document biodiversity and support conservation and agriculture."
  },
  {
    id: "bio102-02",
    course: "BIO 102",
    title: "Microorganisms and Their Importance",
    description: "General Biology II: Microorganisms and Their Importance.",
    type: "Free",
    content: "MICROORGANISMS\nMicroorganisms are organisms or biological agents too small to be seen clearly without magnification. They include bacteria, microscopic fungi, protozoa, microscopic algae and viruses.\n\nBACTERIA\nBacteria are single-celled prokaryotes. Some are useful in decomposition, food production and nitrogen cycling; others cause disease.\n\nFUNGI AND PROTOZOA\nFungi absorb nutrients from organic material and include yeasts and moulds. Protozoa are diverse single-celled eukaryotes, some of which are parasites.\n\nVIRUSES\nViruses are acellular infectious agents that replicate inside living host cells. They contain genetic material surrounded by a protein coat and sometimes an envelope.\n\nBENEFITS AND CONTROL\nMicrobes are used in fermentation, medicine, biotechnology and waste treatment. Hygiene, safe food handling, clean water, vaccination where available and appropriate infection control reduce disease transmission."
  },
  {
    id: "bio102-03",
    course: "BIO 102",
    title: "Reproduction and Development in Organisms",
    description: "General Biology II: Reproduction and Development in Organisms.",
    type: "Premium",
    content: "REPRODUCTION\nReproduction produces new individuals and ensures continuity of species. Asexual reproduction involves one parent and usually produces genetically similar offspring. Sexual reproduction involves the formation and fusion of gametes.\n\nASEXUAL METHODS\nMethods include binary fission, budding, fragmentation, spore formation and vegetative propagation. These methods can allow rapid population increase.\n\nSEXUAL REPRODUCTION\nMeiosis produces haploid gametes in many organisms. Fertilisation joins gametes to form a diploid zygote. Genetic recombination contributes to variation.\n\nDEVELOPMENT\nDevelopment includes cell division, growth, differentiation and the formation of tissues and organs. Embryonic development varies among groups.\n\nPLANT REPRODUCTION\nFlowering plants reproduce sexually through pollination and fertilisation, followed by seed and fruit formation. Vegetative propagation can also produce new plants."
  },
  {
    id: "bio102-04",
    course: "BIO 102",
    title: "Genetics, Heredity and Variation",
    description: "General Biology II: Genetics, Heredity and Variation.",
    type: "Premium",
    content: "HEREDITY\nGenetics studies how characteristics are transmitted from parents to offspring. Genes are units of heredity located at specific positions on chromosomes. Different forms of a gene are called alleles.\n\nDNA AND CHROMOSOMES\nDNA stores genetic information. Chromosomes contain DNA associated with proteins. Most body cells in diploid organisms contain pairs of homologous chromosomes.\n\nMENDELIAN INHERITANCE\nA dominant allele can determine a phenotype in a heterozygote, while a recessive phenotype generally appears when two recessive alleles are present. Genotype refers to genetic makeup; phenotype refers to observable characteristics.\n\nVARIATION\nVariation arises from mutation, recombination, independent assortment, fertilisation and environmental influences. Continuous variation shows a range of values; discontinuous variation falls into distinct categories.\n\nAPPLICATIONS\nGenetics informs medicine, agriculture, conservation, breeding and biotechnology. Genetic information should be handled responsibly and ethically."
  },
  {
    id: "bio102-05",
    course: "BIO 102",
    title: "Human Body Systems and Homeostasis",
    description: "General Biology II: Human Body Systems and Homeostasis.",
    type: "Premium",
    content: "BODY SYSTEMS\nThe human body contains organ systems that work together. Major systems include digestive, respiratory, circulatory, excretory, nervous, endocrine, skeletal, muscular, reproductive and immune systems.\n\nDIGESTION AND RESPIRATION\nThe digestive system breaks food into absorbable nutrients. The respiratory system exchanges oxygen and carbon dioxide between the body and the environment.\n\nCIRCULATION AND EXCRETION\nThe circulatory system transports substances. The kidneys filter blood, regulate water and salts, and produce urine.\n\nCOORDINATION\nThe nervous system transmits rapid electrical signals. The endocrine system uses hormones to regulate processes such as growth, metabolism and reproduction.\n\nHOMEOSTASIS\nHomeostasis maintains relatively stable internal conditions. Negative feedback helps regulate body temperature, blood glucose, water balance and other variables. Body systems cooperate to maintain health."
  },
  {
    id: "csc102-01",
    course: "CSC 102",
    title: "Foundations of Programming and Problem Solving",
    description: "Programming and Problem Solving: Foundations of Programming and Problem Solving.",
    type: "Free",
    content: "PROGRAMMING\nProgramming is the process of designing, writing, testing and maintaining instructions that a computer can execute. A programming language provides rules for expressing these instructions.\n\nPROBLEM-SOLVING STEPS\nUnderstand the task, identify inputs and expected outputs, break the task into smaller parts, design an algorithm, implement it, test it and improve it.\n\nALGORITHMS\nAn algorithm is a finite sequence of precise steps for solving a problem. It should be clear, effective and terminate after a finite number of steps.\n\nPSEUDOCODE\nPseudocode describes logic in readable, language-independent form. It helps programmers plan before writing code.\n\nPROGRAMMING LANGUAGES\nHigh-level languages are designed to be easier for people to read and write. Source code may be compiled or interpreted depending on the language and execution environment."
  },
  {
    id: "csc102-02",
    course: "CSC 102",
    title: "Variables, Data Types and Operators",
    description: "Programming and Problem Solving: Variables, Data Types and Operators.",
    type: "Free",
    content: "VARIABLES\nA variable is a named storage location whose value may change while a program runs. Constants represent values intended not to change.\n\nDATA TYPES\nCommon data types include integers, floating-point numbers, strings, characters and Boolean values. Choosing suitable types helps ensure correct operations and efficient storage.\n\nOPERATORS\nArithmetic operators perform calculations; relational operators compare values; logical operators combine conditions; assignment operators store results.\n\nEXPRESSIONS\nAn expression combines values, variables and operators to produce a result. Operator precedence determines evaluation order, while parentheses can make the intended order explicit.\n\nINPUT AND OUTPUT\nPrograms receive input from users, files or other systems and present output through screens, files or network communication. Validate input to reduce errors and unsafe behaviour."
  },
  {
    id: "csc102-03",
    course: "CSC 102",
    title: "Selection, Iteration and Modular Programming",
    description: "Programming and Problem Solving: Selection, Iteration and Modular Programming.",
    type: "Premium",
    content: "SELECTION\nSelection allows a program to choose among alternatives. Common structures include if, if-else and multi-branch conditions. Conditions evaluate to true or false.\n\nITERATION\nLoops repeat instructions. A for loop is useful when repetition is controlled by a count or sequence; a while loop repeats while a condition remains true. Ensure loops make progress toward termination.\n\nNESTED CONTROL\nA control structure may appear inside another structure. Clear indentation and meaningful names make nested logic easier to understand.\n\nFUNCTIONS\nA function is a named block of reusable code. It may accept parameters and return a result. Functions help divide large problems into manageable units.\n\nMODULAR DESIGN\nModules separate a program into components with clear responsibilities. Good modular design improves testing, reuse, maintenance and teamwork."
  },
  {
    id: "csc102-04",
    course: "CSC 102",
    title: "Arrays, Strings and Basic Data Structures",
    description: "Programming and Problem Solving: Arrays, Strings and Basic Data Structures.",
    type: "Premium",
    content: "ARRAYS\nAn array stores a sequence of values, commonly of the same type, under one name. Elements are accessed by index. Many languages use zero-based indexing, but indexing rules depend on the language.\n\nSTRINGS\nA string is a sequence of characters. Common operations include concatenation, comparison, searching, extracting substrings and determining length.\n\nRECORDS AND STRUCTURES\nA record groups related fields that may have different data types. It can represent an entity such as a student with a name, identification code and score.\n\nBASIC DATA STRUCTURES\nStacks follow last-in, first-out order; queues follow first-in, first-out order. Linked lists connect elements using references. The choice of structure affects performance and ease of implementation.\n\nSEARCHING AND SORTING\nLinear search checks items sequentially. Sorting arranges data according to a key. Select an approach appropriate to data size and requirements."
  },
  {
    id: "csc102-05",
    course: "CSC 102",
    title: "Testing, Debugging and Software Development Practice",
    description: "Programming and Problem Solving: Testing, Debugging and Software Development Practice.",
    type: "Premium",
    content: "PROGRAM ERRORS\nSyntax errors violate language rules; runtime errors occur during execution; logic errors produce incorrect results despite successful execution.\n\nTESTING\nTesting checks whether software behaves as expected. Test normal cases, boundary values, invalid inputs and unusual conditions. Expected results should be defined before testing.\n\nDEBUGGING\nDebugging locates and corrects defects. Reproduce the problem, isolate the cause, inspect program state, make a focused correction and retest related functions.\n\nDOCUMENTATION AND VERSION CONTROL\nComments and technical documentation explain design and usage. Version control records changes, supports collaboration and allows earlier versions to be recovered.\n\nGOOD PRACTICE\nUse meaningful names, consistent formatting, small functions, input validation, secure handling of data and regular backups. Avoid copying code without understanding its licence or behaviour."
  },


  // =====================================================
  // ECO 101 — Principles of Economics I
  // =====================================================,

  makeMaterial(
    "eco101-01",
    "ECO 101",
    "Introduction to Economics and the Problem of Scarcity",
    "Principles of Economics I: Introduction to Economics and the Problem of Scarcity.",
    "Free",
    ["Economics examines how people and societies make choices when resources are limited but wants are many. Scarcity means that available resources cannot satisfy every possible want. Because of scarcity, individuals, firms and governments must make choices. Every choice has an opportunity cost: the value of the next-best alternative forgone.\n\nEconomics is commonly divided into microeconomics, which studies individual consumers, firms and markets, and macroeconomics, which studies the economy as a whole. Positive statements describe what is; normative statements express what ought to be.\n\nThe basic economic questions are what to produce, how to produce and for whom to produce. Different economic systems answer these questions through markets, government planning or a combination of both.\n\nREVISION: Define scarcity, opportunity cost and economics. Distinguish microeconomics from macroeconomics and give one example of each."]
  ),

  makeMaterial(
    "eco101-02",
    "ECO 101",
    "Demand, Supply and Market Equilibrium",
    "Principles of Economics I: Demand, Supply and Market Equilibrium.",
    "Free",
    ["Demand is the quantity of a good or service consumers are willing and able to buy at different prices during a given period, other things being equal. The law of demand states that quantity demanded generally falls when price rises. Supply is the quantity producers are willing and able to offer; the law of supply states that quantity supplied generally rises with price.\n\nPrice, income, tastes, prices of related goods and expectations can affect demand. Production costs, technology, taxes, subsidies and the number of sellers can affect supply. A movement along a curve results from a change in the good's own price; a shift results from another determinant.\n\nEquilibrium occurs where quantity demanded equals quantity supplied. A shortage places upward pressure on price, while a surplus places downward pressure on price.\n\nREVISION: Explain the laws of demand and supply and describe how a rise in production costs affects equilibrium."]
  ),

  makeMaterial(
    "eco101-03",
    "ECO 101",
    "Elasticity and Consumer Choice",
    "Principles of Economics I: Elasticity and Consumer Choice.",
    "Premium",
    ["Elasticity measures how responsive one economic variable is to a change in another. Price elasticity of demand is the percentage change in quantity demanded divided by the percentage change in price. Demand is elastic when the absolute value exceeds one, inelastic when it is below one, and unit elastic when it equals one. Availability of substitutes, necessity, time and the share of income spent influence elasticity.\n\nIncome elasticity measures response to income changes. Cross elasticity measures how demand for one product responds to the price of another; it helps identify substitutes and complements.\n\nConsumers seek to allocate limited income to obtain satisfaction. A budget constraint shows affordable combinations, while preferences help explain the choice among them. In a simple model, consumer equilibrium occurs when the marginal benefit from spending is balanced across goods, subject to the budget.\n\nAPPLICATION: Explain why demand for basic necessities may be relatively inelastic and why a firm should consider elasticity when changing prices."]
  ),

  makeMaterial(
    "eco101-04",
    "ECO 101",
    "Production, Division of Labour and Returns",
    "Principles of Economics I: Production, Division of Labour and Returns.",
    "Premium",
    ["Production is the process of combining resources to create goods and services. The main factors of production are land, labour, capital and entrepreneurship. Land includes natural resources; labour is human effort; capital consists of produced resources used in production; entrepreneurship organises the other factors and bears business risk.\n\nThe short run is a period in which at least one factor is fixed, while in the long run all factors can be varied. The law of diminishing marginal returns states that adding more units of a variable factor to fixed factors will eventually cause the extra output from each additional unit to decline.\n\nDivision of labour allows workers to specialise in tasks. Specialisation can raise productivity, improve skill and save time, but excessive repetition may reduce flexibility. Technology, training and good management can improve production efficiency.\n\nREVISION: Identify the four factors of production and explain diminishing marginal returns with a simple farm or factory example."]
  ),

  makeMaterial(
    "eco101-05",
    "ECO 101",
    "Costs, Revenue and Basic Market Structures",
    "Principles of Economics I: Costs, Revenue and Basic Market Structures.",
    "Premium",
    ["A firm's costs include fixed costs, which do not vary with output in the short run, and variable costs, which change with production. Total cost is fixed cost plus variable cost. Average cost is cost per unit, while marginal cost is the additional cost of producing one more unit. Revenue is the income earned from sales; total revenue equals price multiplied by quantity sold.\n\nProfit is total revenue minus total cost. A firm compares marginal revenue with marginal cost when deciding whether to expand output. Accounting profit and economic profit differ because economic cost includes opportunity cost.\n\nMarket structures vary according to the number of sellers, product differentiation, barriers to entry and market power. Perfect competition has many sellers and homogeneous products; monopoly has one dominant seller with significant entry barriers. Monopolistic competition and oligopoly lie between these extremes.\n\nREVISION: Distinguish fixed and variable costs and compare perfect competition with monopoly."]
  ),

  // =====================================================
  // FULOKESS 115 — Socio-economic Environment in Nigeria
  // =====================================================,

  makeMaterial(
    "fulokess115-01",
    "FULOKESS 115",
    "Meaning and Components of Nigeria's Socio-economic Environment",
    "Socio-economic Environment in Nigeria: Meaning and Components of Nigeria's Socio-economic Environment.",
    "Free",
    ["The socio-economic environment refers to the social and economic conditions that influence how people live, work, interact and pursue opportunities. It includes population characteristics, education, health, employment, income, culture, infrastructure, institutions, technology and the natural environment.\n\nNigeria's society is culturally and linguistically diverse. Its economy includes agriculture, industry, services and public administration. These parts are connected: education affects worker skills, infrastructure affects business costs, and health influences productivity.\n\nThe socio-economic environment changes over time because of population growth, migration, policy, technological change, investment and global events. Understanding these relationships helps students assess development challenges without treating any single factor as the only cause.\n\nREVISION: Define socio-economic environment and identify five factors that influence living standards in Nigeria."]
  ),

  makeMaterial(
    "fulokess115-02",
    "FULOKESS 115",
    "Population, Urbanisation and Social Development",
    "Socio-economic Environment in Nigeria: Population, Urbanisation and Social Development.",
    "Free",
    ["Population studies examine the size, distribution, composition and growth of people. Important measures include birth rate, death rate, fertility, life expectancy and migration. Population can create a large workforce and market, but rapid growth may place pressure on schools, housing, healthcare, transport and jobs when investment does not keep pace.\n\nUrbanisation is the increasing share of people living in towns and cities. It can support larger markets, specialised services and innovation. Poorly managed urban growth may also produce congestion, informal settlements, pollution and pressure on public services.\n\nSocial development concerns improvements in education, health, housing, equality, security and people's ability to participate in society. Indicators should be considered together because income alone does not capture every aspect of well-being.\n\nREVISION: Explain two benefits and three challenges associated with urbanisation."]
  ),

  makeMaterial(
    "fulokess115-03",
    "FULOKESS 115",
    "Natural Resources, Agriculture and Rural Livelihoods",
    "Socio-economic Environment in Nigeria: Natural Resources, Agriculture and Rural Livelihoods.",
    "Premium",
    ["Nigeria has land, water, forests, minerals and energy resources that can support production and employment. Natural resources contribute to development only when institutions, skills, infrastructure and investment allow them to be used productively and responsibly.\n\nAgriculture provides food, raw materials, income and employment. Smallholder and commercial producers face issues such as access to credit, storage, transport, extension services, improved inputs, land tenure and changing weather. Weak storage and transport can increase post-harvest losses and reduce farmers' earnings.\n\nRural livelihoods often combine farming, trading, processing, crafts and wage work. Rural development therefore requires roads, electricity, water, schools, healthcare, market access and secure institutions. Sustainable resource use protects the productive base on which future livelihoods depend.\n\nCASE STUDY: Trace how poor rural roads can affect farm-gate prices, food prices and household income."]
  ),

  makeMaterial(
    "fulokess115-04",
    "FULOKESS 115",
    "Industry, Infrastructure and the Business Environment",
    "Socio-economic Environment in Nigeria: Industry, Infrastructure and the Business Environment.",
    "Premium",
    ["Industry transforms raw materials into manufactured goods and provides construction, utilities and related services. Industrial development can create jobs, increase value added, support technology transfer and broaden exports. Firms depend on reliable electricity, transport, ports, water, digital connectivity, finance and predictable regulation.\n\nInfrastructure lowers the cost of moving people, goods, information and energy. When infrastructure is unreliable, firms may spend more on generators, private transport or storage, making locally produced goods less competitive.\n\nThe business environment also includes access to finance, skills, security, taxation, contract enforcement and administrative procedures. Effective public institutions can reduce uncertainty and encourage long-term investment. Public-private partnerships may help deliver infrastructure, but contracts require transparency, accountability and value-for-money assessment.\n\nREVISION: Explain how electricity and transport constraints affect the productivity and competitiveness of Nigerian firms."]
  ),

  makeMaterial(
    "fulokess115-05",
    "FULOKESS 115",
    "Poverty, Inequality, Employment and Inclusive Development",
    "Socio-economic Environment in Nigeria: Poverty, Inequality, Employment and Inclusive Development.",
    "Premium",
    ["Poverty is a condition in which people lack resources to meet essential needs. It can be measured through income or consumption, but multidimensional measures also consider education, health, housing, sanitation and access to basic services. Inequality describes how income, wealth or opportunities are distributed across people or regions.\n\nUnemployment occurs when people who are available and actively seeking work cannot find employment. Underemployment occurs when workers have fewer hours or use less of their skills than they would like. Informal work provides livelihoods but may involve low earnings and limited social protection.\n\nInclusive development expands opportunities and improves outcomes for groups and regions that may be left behind. Policies can include quality education, healthcare, skills training, productive infrastructure, social protection, fair access to finance and support for small businesses.\n\nREVISION: Distinguish poverty, inequality, unemployment and underemployment. Explain why growth should be assessed alongside distribution and well-being."]
  ),

  // =====================================================
  // ECO 102 — Principles of Economics II
  // =====================================================,

  makeMaterial(
    "eco102-01",
    "ECO 102",
    "National Income and the Measurement of Economic Activity",
    "Principles of Economics II: National Income and the Measurement of Economic Activity.",
    "Free",
    ["National income accounting measures the value of economic activity over a period. Gross domestic product (GDP) is the market value of final goods and services produced within a country's borders during a specified period. It can be estimated using the production, income or expenditure approach.\n\nThe expenditure approach is commonly expressed as GDP = consumption + investment + government spending + exports minus imports. Intermediate goods are excluded to avoid double counting. Nominal GDP uses current prices, while real GDP adjusts for price changes to measure changes in output volume.\n\nGDP is useful but incomplete: it does not fully show income distribution, unpaid work, environmental costs or quality of life. Per-capita GDP is an average and does not reveal how income is shared.\n\nREVISION: Define GDP and distinguish nominal GDP from real GDP."]
  ),

  makeMaterial(
    "eco102-02",
    "ECO 102",
    "Inflation, Unemployment and the Cost of Living",
    "Principles of Economics II: Inflation, Unemployment and the Cost of Living.",
    "Free",
    ["Inflation is a sustained rise in the general price level, which reduces the purchasing power of money. It is commonly measured with a consumer price index that tracks the prices of a representative basket of goods and services. A change in one price is not, by itself, inflation.\n\nDemand-pull inflation can occur when aggregate demand grows faster than productive capacity. Cost-push inflation can arise when input costs such as energy, transport or imported materials increase. Expectations and exchange-rate movements may also influence prices.\n\nUnemployment includes frictional, structural, cyclical and seasonal forms. Inflation and unemployment affect households differently depending on wages, savings, debts and employment security. Reliable data and careful policy analysis are needed to understand their causes.\n\nREVISION: Compare demand-pull and cost-push inflation and explain two social effects of persistent inflation."]
  ),

  makeMaterial(
    "eco102-03",
    "ECO 102",
    "Money, Banking and the Financial System",
    "Principles of Economics II: Money, Banking and the Financial System.",
    "Premium",
    ["Money performs several functions: medium of exchange, unit of account, store of value and standard of deferred payment. Modern economies use cash, bank deposits and electronic payment systems. A good monetary system supports transactions and confidence.\n\nCommercial banks accept deposits, provide payment services and extend loans after assessing risk and liquidity. The central bank manages monetary policy, issues currency, supports financial stability and oversees parts of the banking system under the law.\n\nInterest is the price paid for borrowing or the return received for saving. Credit can finance investment and consumption, but excessive or poorly assessed lending can create default and instability. Financial inclusion means that individuals and businesses can access useful and affordable financial services responsibly.\n\nREVISION: Explain the functions of money and distinguish the roles of a central bank and a commercial bank."]
  ),

  makeMaterial(
    "eco102-04",
    "ECO 102",
    "Fiscal Policy, Monetary Policy and Stabilisation",
    "Principles of Economics II: Fiscal Policy, Monetary Policy and Stabilisation.",
    "Premium",
    ["Fiscal policy uses government spending, taxation and borrowing to influence economic activity. Expansionary fiscal policy may increase spending or reduce taxes to support demand; contractionary policy may reduce spending or raise taxes to restrain demand. The effects depend on timing, financing, economic conditions and the quality of expenditure.\n\nMonetary policy influences money and credit conditions, often through policy interest rates, liquidity operations and other instruments. Its objectives may include price stability, financial stability and support for sustainable economic activity, according to the central bank's mandate.\n\nPolicy choices involve trade-offs. Borrowing can finance productive infrastructure, but persistent deficits and debt-service costs may constrain future budgets. Coordination, credible institutions and transparent public finance improve policy effectiveness.\n\nREVISION: Compare fiscal and monetary policy and discuss why policy transmission may take time."]
  ),

  makeMaterial(
    "eco102-05",
    "ECO 102",
    "International Trade, Exchange Rates and Globalisation",
    "Principles of Economics II: International Trade, Exchange Rates and Globalisation.",
    "Premium",
    ["International trade allows countries to exchange goods and services. Comparative advantage explains how specialisation can benefit trading partners when each concentrates relatively on activities with lower opportunity cost. Trade can expand markets, improve choice and support productivity, but adjustment costs may affect workers and firms exposed to competition.\n\nExports are goods and services sold abroad; imports are purchased from other countries. The balance of trade compares exports and imports of goods, while the broader balance of payments records transactions between residents and the rest of the world.\n\nAn exchange rate is the price of one currency in terms of another. Currency movements affect import prices, export competitiveness, foreign-currency debt and investment decisions. Globalisation increases cross-border flows of goods, services, capital, technology and information.\n\nREVISION: Explain comparative advantage and identify three ways exchange-rate changes can affect an economy."]
  ),

  // =====================================================
  // FULOKECO 110 — Economic History of West Africa
  // =====================================================,

  makeMaterial(
    "fulokeco110-01",
    "FULOKECO 110",
    "West African Societies and Economies before Colonial Rule",
    "Economic History of West Africa: West African Societies and Economies before Colonial Rule.",
    "Free",
    ["Before colonial rule, West Africa contained diverse states, kingdoms, empires and decentralised communities. Economic life included farming, fishing, pastoralism, craft production, mining and long-distance trade. Production was shaped by climate, ecology, technology, political authority and local institutions.\n\nMajor historical centres included the Ghana, Mali and Songhai empires in the western Sudan, as well as coastal and forest states and communities. Political organisation varied, and authority could be centralised or shared among councils, lineage groups and local leaders.\n\nMarkets connected rural producers, craft specialists and long-distance merchants. Salt, gold, kola, textiles, livestock and other goods moved through regional networks. Historical evidence should be interpreted carefully because societies differed across time and place.\n\nREVISION: Identify four economic activities in precolonial West Africa and explain the importance of trade networks."]
  ),

  makeMaterial(
    "fulokeco110-02",
    "FULOKECO 110",
    "Trans-Saharan Trade, Coastal Trade and Regional Networks",
    "Economic History of West Africa: Trans-Saharan Trade, Coastal Trade and Regional Networks.",
    "Free",
    ["Trans-Saharan trade connected West Africa with North Africa and the Mediterranean through routes across the Sahara. Gold, salt, leather, textiles and other commodities moved through trading towns and caravan networks. Commercial exchange also supported the movement of ideas, religious scholarship and technologies.\n\nRiver systems, forest paths and coastal routes connected inland producers to markets. Towns such as Timbuktu and Jenne became important centres of commerce and learning in particular historical periods. Coastal trade expanded through contact with European merchants, changing the direction and organisation of some exchanges.\n\nTrade routes were influenced by security, political control, transport conditions, demand and access to trading partners. They were not static; routes and commercial centres changed as states rose and declined.\n\nREVISION: Describe the role of trans-Saharan trade and explain how trade encouraged urban growth."]
  ),

  makeMaterial(
    "fulokeco110-03",
    "FULOKECO 110",
    "The Atlantic Slave Trade and Its Economic Consequences",
    "Economic History of West Africa: The Atlantic Slave Trade and Its Economic Consequences.",
    "Premium",
    ["The Atlantic slave trade forcibly transported millions of Africans across the Atlantic over several centuries. It was sustained by European commercial demand, plantation economies, shipping networks and the participation of various African political and commercial actors under unequal and changing conditions. Enslavement involved coercion, family separation, violence and profound human loss.\n\nIts consequences extended beyond the people captured. Raiding and insecurity disrupted communities, labour allocation, settlement patterns and political relationships. Some coastal and inland economies became more closely tied to the trade, while other areas experienced displacement and instability.\n\nThe trade also contributed to the growth of Atlantic plantation economies and the accumulation of wealth in parts of Europe and the Americas. Its long-term effects must be studied through demographic, institutional, social and economic evidence rather than a single explanation.\n\nREVISION: Discuss three demographic and three economic consequences of the Atlantic slave trade for West Africa."]
  ),

  makeMaterial(
    "fulokeco110-04",
    "FULOKECO 110",
    "Colonial Conquest, Cash Crops and Colonial Economic Policy",
    "Economic History of West Africa: Colonial Conquest, Cash Crops and Colonial Economic Policy.",
    "Premium",
    ["European colonial rule expanded across West Africa during the late nineteenth and early twentieth centuries. Colonial administrations reorganised taxation, land use, transport, labour and trade to serve administrative and commercial priorities. The impact differed by territory and depended on local conditions and resistance.\n\nRailways, roads and ports were often developed to move export commodities from producing areas to the coast. Cash crops such as cocoa, groundnuts, cotton and palm products became important in different colonies. Export agriculture created income for some producers but also exposed economies to price fluctuations and external demand.\n\nTaxation, labour recruitment, land policies and unequal access to markets shaped colonial economies. Infrastructure could have lasting benefits, but its routes and priorities often reflected extraction and export rather than balanced internal development.\n\nREVISION: Explain how colonial transport policy influenced production and trade patterns in West Africa."]
  ),

  makeMaterial(
    "fulokeco110-05",
    "FULOKECO 110",
    "Independence, Structural Change and Regional Economic Integration",
    "Economic History of West Africa: Independence, Structural Change and Regional Economic Integration.",
    "Premium",
    ["After independence, West African governments pursued different development strategies, including state-led industrialisation, agricultural modernisation, public investment and later market-oriented reforms. Outcomes varied with political stability, commodity prices, institutional capacity, external debt and the quality of policy implementation.\n\nMany economies remained dependent on a limited range of primary exports, making public revenue and foreign exchange vulnerable to world-price changes. Structural adjustment programmes sought to address macroeconomic imbalances through reforms, but their social effects and results differed across countries.\n\nRegional integration aims to increase trade, mobility, investment and cooperation. Institutions such as ECOWAS support regional coordination, although infrastructure gaps, non-tariff barriers, policy differences and insecurity can limit progress.\n\nREVISION: Identify major post-independence development challenges and explain two potential benefits of West African regional integration."]
  ),

  // =====================================================
  // FULOKECO 112 — Economics of Deforestation
  // =====================================================,

  makeMaterial(
    "fulokeco112-01",
    "FULOKECO 112",
    "Forest Resources, Ecosystem Services and Economic Value",
    "Economics of Deforestation: Forest Resources, Ecosystem Services and Economic Value.",
    "Free",
    ["Forests are ecosystems containing trees, plants, animals, microorganisms, soils and water systems. They provide timber and non-timber products, regulate climate and water cycles, store carbon, protect soils, support biodiversity and provide cultural and recreational benefits.\n\nSome forest benefits are traded in markets, such as timber, fuelwood, fruits and medicinal products. Other benefits, including carbon storage, watershed protection and habitat conservation, may not have clear market prices. Their lack of a market price does not mean they have no economic value.\n\nForest resources support livelihoods through farming, gathering, tourism, processing and employment. Sustainable management considers both current use and the ability of ecosystems to continue providing benefits in the future.\n\nREVISION: Identify four forest ecosystem services and distinguish market goods from non-market benefits."]
  ),

  makeMaterial(
    "fulokeco112-02",
    "FULOKECO 112",
    "Deforestation: Causes, Patterns and Socio-economic Drivers",
    "Economics of Deforestation: Deforestation: Causes, Patterns and Socio-economic Drivers.",
    "Free",
    ["Deforestation is the conversion of forest land to another land use or the permanent removal of forest cover. Causes vary by location and may include agricultural expansion, logging, fuelwood collection, mining, roads, settlement growth and infrastructure development.\n\nUnderlying drivers include population and market pressures, poverty, insecure land rights, weak enforcement, subsidies, demand for commodities and limited livelihood alternatives. Not every forest loss has the same cause, and local evidence is essential before designing a response.\n\nDeforestation can provide short-term income or land for production, but it may also reduce soil fertility, increase erosion, affect water systems, release stored carbon and weaken biodiversity. The net social effect depends on benefits, costs, who receives them and how long they last.\n\nREVISION: Distinguish direct causes from underlying drivers of deforestation."]
  ),

  makeMaterial(
    "fulokeco112-03",
    "FULOKECO 112",
    "Market Failure, Externalities and the Economics of Forest Loss",
    "Economics of Deforestation: Market Failure, Externalities and the Economics of Forest Loss.",
    "Premium",
    ["An externality occurs when an activity imposes costs or benefits on people who are not fully represented in the market transaction. Forest conversion may generate private returns for a land user while imposing downstream costs through erosion, flooding risk, carbon emissions or biodiversity loss.\n\nWhen private decision-makers do not bear the full social cost, the market may produce more deforestation than is socially desirable. This is a form of market failure. Public goods and common-pool resources create further challenges because benefits may be difficult to exclude people from, while use by one party can reduce availability for others.\n\nEconomic analysis compares private and social costs and benefits over time. Discounting converts future values into present values, but the chosen discount rate can strongly influence how future environmental losses are treated.\n\nREVISION: Explain a negative externality arising from forest conversion and identify who may bear the cost."]
  ),

  makeMaterial(
    "fulokeco112-04",
    "FULOKECO 112",
    "Valuing Forests and Assessing Land-use Decisions",
    "Economics of Deforestation: Valuing Forests and Assessing Land-use Decisions.",
    "Premium",
    ["Environmental valuation estimates the benefits people receive from ecosystems, including benefits that are not bought and sold. Methods include market pricing for traded products, avoided-damage costs, replacement costs, travel-cost analysis, hedonic pricing and stated-preference surveys. Each method has assumptions and limitations.\n\nCost-benefit analysis compares the expected social benefits and costs of alternative land uses over time. It should include environmental effects, distributional impacts, uncertainty and irreversible losses where relevant. A project may be privately profitable but socially undesirable if external costs are large.\n\nValuation should not imply that every cultural or ecological value can be reduced perfectly to money. Quantitative estimates can support decisions, but they should be combined with ecological evidence, community knowledge and transparent public deliberation.\n\nREVISION: Compare two methods of valuing forest benefits and state one limitation of cost-benefit analysis."]
  ),

  makeMaterial(
    "fulokeco112-05",
    "FULOKECO 112",
    "Forest Policy, Sustainable Management and Community Incentives",
    "Economics of Deforestation: Forest Policy, Sustainable Management and Community Incentives.",
    "Premium",
    ["Forest policy seeks to balance livelihoods, production, conservation and the rights of communities. Instruments include protected areas, sustainable harvesting rules, land-tenure reform, environmental impact assessment, restoration programmes, taxes, fees, subsidies and payments for ecosystem services.\n\nCommunity forestry can involve local people in decisions and benefit-sharing. Its success depends on secure rights, transparent governance, meaningful participation, technical support and fair enforcement. Policies that exclude forest-dependent communities without alternatives may create hardship or encourage illegal use.\n\nMonitoring uses field surveys, satellite imagery, forest inventories and community reporting to track forest cover and management outcomes. Reforestation restores tree cover, while ecological restoration seeks to recover broader ecosystem functions. Planting trees alone does not always recreate a natural forest.\n\nREVISION: Propose an integrated strategy for reducing deforestation while protecting local livelihoods."]
  ),

  // =====================================================
  // ECO 201 — Introduction to Microeconomics I
  // =====================================================,

  makeMaterial(
    "eco201-01",
    "ECO 201",
    "Consumer Preferences, Utility and Budget Constraints",
    "Introduction to Microeconomics I: Consumer Preferences, Utility and Budget Constraints.",
    "Free",
    ["Microeconomics studies the choices of consumers and firms and how they interact in markets. Consumer theory examines how individuals allocate limited income among goods and services to obtain satisfaction. Utility is a model of preference or satisfaction, not necessarily a directly measurable quantity.\n\nA budget constraint shows combinations of goods a consumer can afford at given prices and income. A change in income shifts the budget line, while a change in one price changes its slope. Indifference curves represent combinations that provide equal satisfaction under standard assumptions.\n\nConsumer choice is influenced by preferences, prices, income, information and constraints. Real-world decisions may also be affected by habits, uncertainty, social norms and limited information.\n\nREVISION: Explain a budget constraint and describe how it changes when income increases."]
  ),

  makeMaterial(
    "eco201-02",
    "ECO 201",
    "Demand Theory, Market Demand and Consumer Surplus",
    "Introduction to Microeconomics I: Demand Theory, Market Demand and Consumer Surplus.",
    "Free",
    ["Individual demand describes the quantities a consumer is willing and able to purchase at different prices. Market demand is obtained by adding individual quantities demanded at each price. The law of demand describes an inverse relationship between price and quantity demanded, other things being equal.\n\nA demand curve may shift because of income, tastes, expectations, population, advertising or prices of related goods. A normal good experiences increased demand when income rises; an inferior good may experience reduced demand as income rises, within the relevant range.\n\nConsumer surplus is the difference between what buyers are willing to pay and what they actually pay. It helps illustrate the benefit consumers receive from market exchange, although its measurement relies on assumptions about preferences and demand.\n\nREVISION: Distinguish a movement along a demand curve from a shift and explain consumer surplus."]
  ),

  makeMaterial(
    "eco201-03",
    "ECO 201",
    "Production Functions and the Theory of the Firm",
    "Introduction to Microeconomics I: Production Functions and the Theory of the Firm.",
    "Premium",
    ["A production function describes the maximum output obtainable from combinations of inputs, given technology. Inputs commonly include labour, capital, land and materials. The short run contains at least one fixed input; in the long run the firm can adjust all inputs.\n\nTotal product is total output, average product is output per unit of a variable input, and marginal product is the extra output from an additional unit of that input. The law of diminishing marginal returns explains why marginal product may eventually decline when more variable input is combined with fixed factors.\n\nFirms choose production methods in light of input prices, technology, output demand and constraints. Productivity improvements can come from training, better equipment, process design, specialisation and innovation.\n\nREVISION: Define total, average and marginal product and explain how they are related."]
  ),

  makeMaterial(
    "eco201-04",
    "ECO 201",
    "Cost Theory, Revenue and Profit Maximisation",
    "Introduction to Microeconomics I: Cost Theory, Revenue and Profit Maximisation.",
    "Premium",
    ["Economic cost includes explicit payments and the opportunity cost of resources owned by the firm. Fixed cost does not vary with output in the short run, while variable cost changes with production. Average cost is cost per unit and marginal cost is the additional cost of one more unit.\n\nTotal revenue equals price multiplied by quantity sold. Average revenue is revenue per unit, and marginal revenue is the extra revenue from selling one more unit. Profit is total revenue minus total economic cost.\n\nIn a standard profit-maximisation model, a firm chooses output where marginal revenue equals marginal cost, provided the relevant conditions are satisfied. The firm must also consider whether it should operate or temporarily shut down in the short run.\n\nREVISION: Explain the relationship between marginal cost, marginal revenue and a firm's output decision."]
  ),

  makeMaterial(
    "eco201-05",
    "ECO 201",
    "Perfect Competition, Monopoly and Market Power",
    "Introduction to Microeconomics I: Perfect Competition, Monopoly and Market Power.",
    "Premium",
    ["Market structure describes the competitive conditions under which firms operate. Perfect competition is characterised by many buyers and sellers, relatively homogeneous products, good information and low barriers to entry. Individual firms are price takers in the basic model.\n\nA monopoly exists when one firm is the sole supplier of a product with no close substitute and entry barriers protect its position. A monopolist has market power but remains constrained by demand, costs, regulation and possible substitutes.\n\nMarket power can influence price, output, innovation and consumer welfare. Competition policy seeks to discourage harmful conduct such as collusion or abuse of dominance while allowing efficient firms to compete. Actual markets often differ from simplified textbook models.\n\nREVISION: Compare price determination under perfect competition and monopoly and explain why barriers to entry matter."]
  ),

  // =====================================================
  // ECO 205 — Structure of Nigerian Economy
  // =====================================================,

  makeMaterial(
    "eco205-01",
    "ECO 205",
    "Overview and Structural Features of the Nigerian Economy",
    "Structure of Nigerian Economy: Overview and Structural Features of the Nigerian Economy.",
    "Free",
    ["The structure of an economy describes how production, employment, income and resources are distributed across sectors and activities. Nigeria's economy includes agriculture, industry and services, alongside public administration and informal economic activity. The relative contribution of each sector can differ depending on whether it is measured by output, employment or exports.\n\nA structural transformation occurs when resources and workers move between sectors as productivity, technology and demand change. Development is stronger when workers can move into more productive activities and firms can expand through investment, skills and reliable infrastructure.\n\nNigeria's economy is influenced by population, institutions, natural resources, public policy, technology and international markets. Understanding the structure requires looking beyond one headline indicator.\n\nREVISION: Identify the major sectors of the Nigerian economy and explain why output share and employment share may differ."]
  ),

  makeMaterial(
    "eco205-02",
    "ECO 205",
    "Agriculture, Food Systems and Rural Transformation",
    "Structure of Nigerian Economy: Agriculture, Food Systems and Rural Transformation.",
    "Free",
    ["Agriculture contributes to food supply, employment, raw materials, export earnings and rural livelihoods. It includes crop production, livestock, fisheries, forestry and related processing and distribution activities. Smallholders and larger commercial producers operate under different resource and market conditions.\n\nProductivity depends on land, water, improved inputs, extension advice, finance, storage, transport, research, market information and secure access to resources. Climate variability, pests, insecurity and post-harvest losses can reduce output and household income.\n\nAn effective food system links farmers to processors, wholesalers, retailers and consumers. Agro-processing adds value and can create non-farm employment. Policies should improve productivity while protecting soil, water and the long-term resource base.\n\nREVISION: Explain five constraints facing Nigerian agriculture and discuss how agro-processing can support rural development."]
  ),

  makeMaterial(
    "eco205-03",
    "ECO 205",
    "Oil, Gas, Solid Minerals and Resource Dependence",
    "Structure of Nigerian Economy: Oil, Gas, Solid Minerals and Resource Dependence.",
    "Premium",
    ["Oil and gas have played a major role in Nigeria's export earnings and public revenue. Dependence on a narrow range of commodities exposes the economy to global price changes, production disruptions and uncertainty in government finances. Resource revenue can support development when it is managed transparently and invested productively.\n\nThe resource curse describes circumstances in which resource abundance is associated with weak diversification, governance problems, volatility or conflict. These outcomes are not inevitable; institutions, fiscal rules, accountability and investment choices matter.\n\nSolid minerals offer diversification potential, but development requires geological information, infrastructure, responsible licensing, environmental safeguards, formalisation and local value addition. Communities should be considered in benefit-sharing and environmental management.\n\nREVISION: Explain commodity-price volatility and identify policies that can reduce excessive dependence on oil revenue."]
  ),

  makeMaterial(
    "eco205-04",
    "ECO 205",
    "Manufacturing, Services, Trade and Industrial Development",
    "Structure of Nigerian Economy: Manufacturing, Services, Trade and Industrial Development.",
    "Premium",
    ["Manufacturing transforms inputs into finished or intermediate goods and can create productivity spillovers, skilled jobs and export opportunities. Its performance depends on power, transport, finance, technology, standards, skills, access to inputs and predictable regulation.\n\nThe services sector includes trade, transport, finance, telecommunications, education, health, tourism and professional services. Modern services can raise productivity across the economy by improving logistics, information, payments and business support.\n\nIndustrial policy may support infrastructure, skills, research, competition, export development and access to finance. Support should be transparent and evaluated against measurable outcomes to avoid protecting inefficient firms indefinitely. Strong domestic linkages help manufacturing create demand for local suppliers.\n\nREVISION: Discuss the role of manufacturing and services in economic diversification and identify key barriers to industrial growth."]
  ),

  makeMaterial(
    "eco205-05",
    "ECO 205",
    "Public Finance, Labour Markets and Sustainable Economic Development",
    "Structure of Nigerian Economy: Public Finance, Labour Markets and Sustainable Economic Development.",
    "Premium",
    ["Public finance examines government revenue, expenditure, borrowing and debt management. Taxes fund public services and infrastructure, while spending choices influence distribution and productivity. A sound budget process requires credible forecasts, transparent procurement, accountability and evaluation of outcomes.\n\nLabour markets connect workers with employers. Employment outcomes are influenced by education, skills, technology, labour demand, mobility, regulation and economic growth. Youth unemployment and skills mismatch can limit the productive use of a growing workforce.\n\nSustainable development combines economic progress with social inclusion and environmental protection. It requires investment in human capital, resilient infrastructure, responsible resource use, innovation and institutions that support fair opportunities.\n\nREVISION: Explain how public spending on education and infrastructure can affect long-run productivity, and identify two indicators of inclusive development."]
  ),

  // =====================================================
  // EDS 303 — Entrepreneurship Mentorship
  // =====================================================,

  makeMaterial(
    "eds303-01",
    "EDS 303",
    "Entrepreneurial Mindset, Opportunity Recognition and Personal Goals",
    "Entrepreneurship Mentorship: Entrepreneurial Mindset, Opportunity Recognition and Personal Goals.",
    "Free",
    ["Entrepreneurship involves identifying opportunities and organising resources to create value. Entrepreneurs may establish new businesses, improve existing organisations or develop social ventures. An entrepreneurial mindset includes curiosity, initiative, resilience, ethical judgement, learning from feedback and willingness to test assumptions.\n\nAn opportunity is more than an interesting idea: it addresses a real need for a group of customers or beneficiaries and can be delivered in a practical way. Entrepreneurs observe problems, study changing behaviour, examine gaps in existing solutions and assess their own skills and resources.\n\nPersonal goals should be specific and realistic. A development plan can identify skills to acquire, people to learn from, milestones and evidence of progress.\n\nACTIVITY: List three problems you have observed and identify who experiences each problem and how they currently respond."]
  ),

  makeMaterial(
    "eds303-02",
    "EDS 303",
    "Customer Discovery, Market Research and Value Proposition",
    "Entrepreneurship Mentorship: Customer Discovery, Market Research and Value Proposition.",
    "Free",
    ["Customer discovery tests whether a proposed product or service solves a meaningful problem. Entrepreneurs should identify a target customer, understand the customer's circumstances and investigate current alternatives before investing heavily.\n\nPrimary research includes interviews, observation, surveys and small experiments. Secondary research uses existing reports, industry data, public statistics and competitor information. Questions should be neutral and should explore actual behaviour rather than simply asking whether someone likes an idea.\n\nA value proposition explains the benefit offered, the customer served and why the solution is useful compared with alternatives. A clear value proposition is specific, credible and supported by evidence.\n\nACTIVITY: Write a one-sentence value proposition and prepare five open-ended questions for potential customers."]
  ),

  makeMaterial(
    "eds303-03",
    "EDS 303",
    "Business Models, Planning and Minimum Viable Products",
    "Entrepreneurship Mentorship: Business Models, Planning and Minimum Viable Products.",
    "Premium",
    ["A business model explains how an organisation creates, delivers and captures value. Key elements include customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, partners and cost structure.\n\nA business plan develops the idea into an organised proposal. It commonly covers the problem, market, product, operations, marketing, management, financial assumptions, risks and milestones. Plans should be based on evidence and updated as conditions change.\n\nA minimum viable product is a basic version or experiment designed to test important assumptions with real users. It should be sufficient to generate useful feedback without unnecessary spending. Testing helps entrepreneurs learn before scaling.\n\nMENTORSHIP TASK: Identify three assumptions in a business idea and design a low-cost test for each."]
  ),

  makeMaterial(
    "eds303-04",
    "EDS 303",
    "Startup Finance, Record Keeping and Financial Management",
    "Entrepreneurship Mentorship: Startup Finance, Record Keeping and Financial Management.",
    "Premium",
    ["Startup finance may come from personal savings, family contributions, grants, loans, equity investment, customer pre-orders or partnerships. Each source has different costs, obligations, risks and effects on ownership. Entrepreneurs should match financing to the stage and cash-flow needs of the venture.\n\nA cash-flow forecast estimates when money will enter and leave the business. Profit does not guarantee that cash is available when bills fall due. Budgets, sales records, expense records, invoices and bank reconciliations help owners monitor performance and make informed decisions.\n\nBasic financial statements include the income statement, balance sheet and cash-flow statement. Entrepreneurs should separate business and personal funds, keep accurate records, understand tax obligations and avoid borrowing without a realistic repayment plan.\n\nACTIVITY: Prepare a simple monthly cash-flow forecast and identify the point at which cash may become insufficient."]
  ),

  makeMaterial(
    "eds303-05",
    "EDS 303",
    "Marketing, Operations, Mentorship Ethics and Business Growth",
    "Entrepreneurship Mentorship: Marketing, Operations, Mentorship Ethics and Business Growth.",
    "Premium",
    ["Marketing connects a business with customers through product design, pricing, promotion and distribution. Digital channels such as websites, search, email and social media can extend reach, but marketing claims should be truthful and customer data handled responsibly. Customer retention depends on reliability, service quality and trust.\n\nOperations cover the processes used to deliver products or services. Entrepreneurs should define roles, monitor quality, manage suppliers, maintain safety and establish procedures for handling complaints. Growth should not exceed the organisation's ability to maintain standards and cash flow.\n\nMentorship is a developmental relationship in which an experienced person supports learning through questions, feedback, networks and guidance. Ethical mentoring requires confidentiality, honesty, respect, clear boundaries and disclosure of conflicts of interest. The mentee remains responsible for decisions and should evaluate advice critically.\n\nGROWTH PLAN: Set one measurable business goal, one learning goal and one customer-service improvement for the next 90 days."]
  )
];

export default studyMaterials;
