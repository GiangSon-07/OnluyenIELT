/* Original supplementary lessons, per-lesson illustrations, and topic vocabulary. */
(function () {
  'use strict';
  const D = window.IELTData;
  if (!D) return;

  const newListening = [
    {
      id: 'ls-market', title: 'At the Weekend Market', topic: 'Daily Life', level: 'A2', duration: '3 min',
      transcript: 'On Saturday morning, Linh visited the local market with her brother. They bought fresh oranges, tomatoes, and a loaf of bread. A farmer explained that the vegetables had been picked that morning. Before going home, they stopped at a small coffee stall. Linh enjoyed the friendly atmosphere and decided to return next weekend.',
      questions: [
        { q: 'When did Linh visit the market?', options: ['Saturday morning', 'Friday evening', 'Sunday afternoon'], answer: 0, why: 'She visited on Saturday morning.' },
        { q: 'What did the farmer explain?', options: ['The market was closing', 'The vegetables were picked that morning', 'The coffee was locally made'], answer: 1, why: 'The farmer said the vegetables had been picked that morning.' }
      ]
    },
    {
      id: 'ls-library', title: 'A Visit to the City Library', topic: 'Education', level: 'B1', duration: '4 min',
      transcript: 'The city library has introduced a quiet study floor and a collaborative learning room. Students can reserve the room online for up to two hours. The library also runs a free conversation club every Wednesday at six. Visitors should bring their library card to borrow books, but anyone can use the reading areas without registering.',
      questions: [
        { q: 'How long can students reserve the learning room?', options: ['One hour', 'Up to two hours', 'All day'], answer: 1, why: 'The room can be reserved for up to two hours.' },
        { q: 'When does the conversation club meet?', options: ['Wednesday at six', 'Tuesday at five', 'Friday at seven'], answer: 0, why: 'The club meets every Wednesday at six.' }
      ]
    }
  ];
  const newReading = [
    {
      id: 'rd-urbanfarms', title: 'Farming on City Rooftops', level: 'B1', topic: 'Environment', duration: '5 min',
      text: 'Rooftop farms are turning unused urban spaces into productive gardens. Residents grow herbs and vegetables in containers, while lightweight systems collect rainwater for irrigation. These projects do not replace large farms, but they can shorten the journey from harvest to table. They also give neighbours a shared place to learn about food and biodiversity. Successful rooftop gardens need safe access, suitable sunlight, and regular care.',
      questions: [
        { q: 'What is one benefit of rooftop farms?', options: ['They replace all rural farms', 'They can shorten the journey from harvest to table', 'They need no maintenance'], answer: 1, why: 'The passage says they shorten the journey from harvest to table.' },
        { q: 'What do successful rooftop gardens require?', options: ['Safe access and regular care', 'A large river nearby', 'No sunlight'], answer: 0, why: 'Safe access, sunlight, and regular care are listed.' }
      ]
    },
    {
      id: 'rd-sleepstudy', title: 'The Science of Short Study Breaks', level: 'A2', topic: 'Health', duration: '4 min',
      text: 'Many learners try to study for hours without stopping. However, a short break can help the brain return to a task with more energy. During a break, stand up, drink some water, or look away from a screen. A simple routine is to focus for twenty-five minutes and rest for five. People are different, so learners can adjust the timing and choose a schedule that feels comfortable.',
      questions: [
        { q: 'How long is the suggested short break?', options: ['Five minutes', 'Twenty-five minutes', 'One hour'], answer: 0, why: 'The routine suggests resting for five minutes.' },
        { q: 'What can learners do during a break?', options: ['Drink water', 'Start another screen task', 'Skip all rest'], answer: 0, why: 'Drinking water is one suggested activity.' }
      ]
    }
  ];
  const newSpeaking = [
    { id: 'sp-community', title: 'A helpful community project', part: 'Part 2', level: 'B1', topic: 'Society', duration: '4 min', prompt: 'Describe a community project that helped local people. Say what it was, who took part, and how it made a difference.', ideas: ['A neighbourhood clean-up', 'A shared garden', 'A free local class'], vocabulary: ['volunteer', 'neighbourhood', 'benefit'] },
    { id: 'sp-learningapp', title: 'A useful learning app', part: 'Part 1', level: 'A2', topic: 'Technology', duration: '3 min', prompt: 'Talk about an app or website you use to learn. What do you learn, how often do you use it, and why is it helpful?', ideas: ['What the app teaches', 'A feature you enjoy', 'How it supports your routine'], vocabulary: ['practice', 'convenient', 'progress'] }
  ];
  const newWriting = [
    { id: 'wr-publicspaces', type: 'Opinion Paragraph', level: 'A2', topic: 'Society', duration: '12 min', prompt: 'Write a paragraph about a public place in your neighbourhood that people enjoy using. Explain what makes it welcoming.', guidance: 'Write a clear topic sentence, give two supporting details, and finish with a short conclusion.' },
    { id: 'wr-healthyhabits', type: 'Opinion Essay', level: 'B1', topic: 'Health', duration: '20 min', prompt: 'Some people believe schools should teach healthy habits as well as academic subjects. Do you agree or disagree?', guidance: 'State your opinion, develop two reasons with examples, and conclude by restating your position.' }
  ];

  newListening.forEach(x => D.listening.lessons.push(x));
  newReading.forEach(x => D.reading.lessons.push(x));
  newSpeaking.forEach(x => D.speaking.push(x));
  newWriting.forEach(x => D.writingPrompts.push(x));

  // Each lesson receives its own locally generated SVG illustration, with no external image dependency.
  const palettes = [
    ['#e5f5ff', '#58aee0', '#315f7d'], ['#e8f7f0', '#58b89e', '#315f67'],
    ['#fff3df', '#e3ad55', '#765a36'], ['#f0edff', '#8e88d8', '#504d80'],
    ['#fff0ec', '#e28c79', '#80504a'], ['#e8f3ff', '#6996d3', '#3b5f82'],
    ['#eff8e9', '#8cb867', '#4f7048'], ['#fceafa', '#ce83b9', '#7b5073']
  ];
  const icons = { listening: '♫', reading: '▤', speaking: '☏', writing: '✎' };
  function escapeXml(value) {
    return String(value || '').replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;' })[ch]);
  }
  function illustration(skill, lesson, index) {
    const palette = palettes[index % palettes.length];
    const title = escapeXml(lesson.title).slice(0, 34);
    const topic = escapeXml(lesson.topic || lesson.part || lesson.type || skill).slice(0, 25);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" rx="28" fill="${palette[0]}"/><circle cx="520" cy="78" r="58" fill="#fff" opacity=".55"/><circle cx="95" cy="294" r="83" fill="#fff" opacity=".45"/><path d="M0 278 Q140 210 280 274 T640 250 V360 H0Z" fill="${palette[1]}" opacity=".24"/><rect x="210" y="78" width="220" height="174" rx="32" fill="#fff" opacity=".88"/><circle cx="320" cy="145" r="48" fill="${palette[0]}"/><text x="320" y="164" text-anchor="middle" font-size="54" font-family="Arial,sans-serif" fill="${palette[2]}">${icons[skill] || '✦'}</text><path d="M270 218h100" stroke="${palette[1]}" stroke-width="9" stroke-linecap="round"/><path d="M290 238h60" stroke="${palette[1]}" stroke-width="7" stroke-linecap="round" opacity=".65"/><rect x="30" y="30" width="144" height="34" rx="17" fill="#fff" opacity=".8"/><text x="102" y="52" text-anchor="middle" font-size="14" font-weight="700" font-family="Arial,sans-serif" fill="${palette[2]}">${topic}</text><text x="320" y="310" text-anchor="middle" font-size="20" font-weight="700" font-family="Arial,sans-serif" fill="${palette[2]}">${title}</text><text x="320" y="338" text-anchor="middle" font-size="12" font-family="Arial,sans-serif" fill="${palette[2]}" opacity=".75">LEARN • PRACTICE • GROW</text></svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }
  [['listening', D.listening.lessons], ['reading', D.reading.lessons], ['speaking', D.speaking], ['writing', D.writingPrompts]].forEach(([skill, lessons]) => {
    lessons.forEach((lesson, index) => { lesson.image = illustration(skill, lesson, index); });
  });

  // Expand the core themes to about 20 entries each while preserving existing words.
  const topics = {
    'Daily Life': [
      ['routine','thói quen hằng ngày'],['appointment','cuộc hẹn'],['household','hộ gia đình'],['neighbourhood','khu dân cư'],['errand','việc vặt'],['schedule','lịch trình'],['habit','thói quen'],['convenient','thuận tiện'],['purchase','món hàng; việc mua'],['budget','ngân sách'],['grocery','hàng tạp hóa'],['repair','sửa chữa'],['relax','thư giãn'],['organise','sắp xếp'],['available','có sẵn'],['crowded','đông đúc'],['laundry','việc giặt giũ'],['meal','bữa ăn'],['borrow','mượn'],['lend','cho mượn'],['prepare','chuẩn bị'],['nearby','gần đây']
    ],
    Education: [
      ['assignment','bài tập được giao'],['attend','tham dự'],['concentrate','tập trung'],['revise','ôn tập'],['lecture','bài giảng'],['scholarship','học bổng'],['qualification','bằng cấp; trình độ'],['deadline','hạn chót'],['knowledge','kiến thức'],['skill','kỹ năng'],['literacy','khả năng đọc viết'],['graduate','tốt nghiệp'],['mentor','người hướng dẫn'],['participate','tham gia'],['assessment','sự đánh giá'],['academic','thuộc học thuật'],['memorise','ghi nhớ'],['classmate','bạn cùng lớp'],['coursework','bài tập trong khóa học'],['feedback','phản hồi'],['achievement','thành tích'],['effective','có hiệu quả']
    ],
    Environment: [
      ['renewable','có thể tái tạo'],['emission','khí thải'],['pollution','ô nhiễm'],['recycle','tái chế'],['habitat','môi trường sống'],['climate','khí hậu'],['conservation','sự bảo tồn'],['ecosystem','hệ sinh thái'],['drought','hạn hán'],['flood','lũ lụt'],['compost','phân hữu cơ; ủ phân'],['landfill','bãi chôn lấp'],['resource','tài nguyên'],['solar','thuộc năng lượng mặt trời'],['wildlife','động vật hoang dã'],['organic','hữu cơ'],['plastic-free','không dùng nhựa'],['carbon footprint','dấu chân carbon'],['energy-efficient','tiết kiệm năng lượng'],['native species','loài bản địa'],['green space','không gian xanh'],['water supply','nguồn cung cấp nước']
    ],
    Travel: [
      ['itinerary','lịch trình chuyến đi'],['accommodation','chỗ ở'],['departure','sự khởi hành'],['arrival','sự đến nơi'],['route','tuyến đường'],['fare','giá vé'],['luggage','hành lý'],['passenger','hành khách'],['reservation','sự đặt chỗ'],['platform','sân ga'],['delay','sự trì hoãn'],['commuter','người đi làm thường xuyên'],['traffic','giao thông'],['journey','hành trình'],['sightseeing','việc tham quan'],['local transport','phương tiện địa phương'],['map','bản đồ'],['vehicle','phương tiện'],['destination','điểm đến'],['pedestrian','người đi bộ'],['departure gate','cổng khởi hành'],['travel insurance','bảo hiểm du lịch']
    ],
    Technology: [
      ['device','thiết bị'],['software','phần mềm'],['download','tải xuống'],['upload','tải lên'],['privacy','quyền riêng tư'],['password','mật khẩu'],['wireless','không dây'],['update','bản cập nhật; cập nhật'],['data','dữ liệu'],['online','trực tuyến'],['digital','kỹ thuật số'],['screen time','thời gian sử dụng màn hình'],['artificial intelligence','trí tuệ nhân tạo'],['automation','sự tự động hóa'],['network','mạng lưới'],['connection','kết nối'],['user-friendly','dễ sử dụng'],['notification','thông báo'],['platform','nền tảng'],['accessibility','khả năng tiếp cận'],['backup','bản sao lưu'],['cybersecurity','an ninh mạng']
    ],
    Health: [
      ['balanced diet','chế độ ăn cân bằng'],['exercise','tập thể dục'],['symptom','triệu chứng'],['treatment','sự điều trị'],['prevent','ngăn ngừa'],['recovery','sự hồi phục'],['nutrition','dinh dưỡng'],['hydration','sự cung cấp đủ nước'],['medicine','thuốc'],['patient','bệnh nhân'],['medical advice','lời khuyên y tế'],['physical activity','hoạt động thể chất'],['mental health','sức khỏe tinh thần'],['stress','căng thẳng'],['rest','sự nghỉ ngơi'],['immune system','hệ miễn dịch'],['appointment','cuộc hẹn khám'],['healthy lifestyle','lối sống lành mạnh'],['injury','chấn thương'],['wellness','sức khỏe toàn diện'],['sleep quality','chất lượng giấc ngủ'],['healthcare','dịch vụ chăm sóc sức khỏe']
    ],
    Society: [
      ['community','cộng đồng'],['volunteer','tình nguyện viên; tình nguyện'],['equality','sự bình đẳng'],['poverty','sự nghèo đói'],['charity','tổ chức từ thiện'],['resident','cư dân'],['public service','dịch vụ công'],['generation','thế hệ'],['identity','bản sắc'],['inclusion','sự hòa nhập'],['responsibility','trách nhiệm'],['neighbour','hàng xóm'],['population','dân số'],['employment','việc làm'],['social issue','vấn đề xã hội'],['support network','mạng lưới hỗ trợ'],['cooperate','hợp tác'],['access','khả năng tiếp cận'],['diversity','sự đa dạng'],['public space','không gian công cộng'],['well-being','sức khỏe và hạnh phúc'],['affordable housing','nhà ở có giá phải chăng']
    ],
    Culture: [
      ['tradition','truyền thống'],['festival','lễ hội'],['custom','phong tục'],['craft','nghề thủ công'],['performance','buổi biểu diễn'],['exhibition','triển lãm'],['ceremony','nghi lễ'],['costume','trang phục'],['recipe','công thức nấu ăn'],['oral history','lịch sử truyền miệng'],['cultural heritage','di sản văn hóa'],['instrument','nhạc cụ'],['artwork','tác phẩm nghệ thuật'],['celebrate','kỷ niệm; tổ chức lễ'],['ancestor','tổ tiên'],['symbol','biểu tượng'],['regional','thuộc vùng miền'],['preserve','gìn giữ; bảo tồn'],['museum','bảo tàng'],['creative','sáng tạo'],['belief','niềm tin'],['cultural exchange','giao lưu văn hóa']
    ],
    'Academic Vocabulary': [
      ['argument','lập luận'],['approach','cách tiếp cận'],['concept','khái niệm'],['conclude','kết luận'],['demonstrate','chứng minh; thể hiện'],['factor','yếu tố'],['impact','tác động'],['indicate','chỉ ra'],['method','phương pháp'],['occur','xảy ra'],['policy','chính sách'],['process','quá trình'],['require','đòi hỏi'],['respond','phản hồi'],['significant','đáng kể'],['source','nguồn'],['specific','cụ thể'],['structure','cấu trúc'],['theory','lý thuyết'],['valid','hợp lệ; có căn cứ'],['variable','biến số'],['benefit','lợi ích']
    ]
  };
  const existing = D.vocabulary || (D.vocabulary = []);
  Object.entries(topics).forEach(([topic, candidates]) => {
    const wordsInTopic = () => existing.filter(item => item.topic === topic).length;
    candidates.forEach(([word, meaning]) => {
      if (wordsInTopic() >= 20) return;
      if (existing.some(item => item.word.toLowerCase() === word.toLowerCase() && item.topic === topic)) return;
      existing.push({
        word, ipa: '', pos: 'word / phrase', meaning,
        example: `This ${topic.toLowerCase()} example shows how to use “${word}” in context.`,
        synonyms: [], antonyms: [], topic
      });
    });
  });
})();
