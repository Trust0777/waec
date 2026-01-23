 $(document).ready(function () {
            // Hide everything except the start screen at the beginning
            $("#quiz-form").hide();
            $(".question").hide();
            $("#result-screen").hide();

            // Start button: show first question, hide start screen
            $("#start-btn").on("click", function () {
                $("#start-screen").hide();
                $("#quiz-form").show();
                $(".question").hide();
                $("#q1").show();
            });

            // Next button: hide current question, show next one
            $(".next-btn").on("click", function () {
                var currentQuestion = $(this).closest(".question");
                var nextQuestion = currentQuestion.next(".question");
                if (nextQuestion.length) {
                    currentQuestion.hide();
                    nextQuestion.show();
                }
            });

            // Previous button: hide current question, show previous one
            $(".prev-btn").on("click", function () {
                var currentQuestion = $(this).closest(".question");
                var prevQuestion = currentQuestion.prev(".question");
                if (prevQuestion.length) {
                    currentQuestion.hide();
                    prevQuestion.show();
                }
            });

            // Submit button: calculate score, show result screen
            $("#submit-btn").on("click", function () {
                var score = 0;

                // Check answers
                if ($("input[name='q1']:checked").val() === "4") score++;
                if ($("input[name='q2']:checked").val() === "paris") score++;
                if ($("input[name='q3']:checked").val() === "blue") score++;

                // Hide quiz, show result
                $("#quiz-form").hide();
                $("#result-screen").show();

                $("#score").text(score);

                // Simple message based on score
                var msg = "";
                if (score === 3) msg = "Excellent! You got all questions right.";
                else if (score === 2) msg = "Good job! Just one more to get perfect.";
                else if (score === 1) msg = "You got one correct. Keep practicing!";
                else msg = "No correct answers this time. Try again!";

                $("#message").text(msg);
            });

            // Restart button: reset quiz
            $("#restart-btn").on("click", function () {
                // Uncheck all answers
                $("input[type='radio']").prop("checked", false);

                // Hide result, show start screen again
                $("#result-screen").hide();
                $("#start-screen").show();
            });
        });
