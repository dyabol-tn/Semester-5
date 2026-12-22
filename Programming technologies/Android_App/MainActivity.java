package com.example.laboratory_work_8;

import android.content.Intent;
import android.os.Bundle;
import android.view.GestureDetector;
import android.view.MotionEvent;
import android.view.View;
import android.view.animation.Animation;
import android.view.animation.AnimationUtils;
import android.widget.AdapterView;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.RadioButton;
import android.widget.RadioGroup;
import android.widget.Spinner;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.GestureDetectorCompat;

public class MainActivity extends AppCompatActivity {

    private EditText etA, etB, etX;
    private TextView tvResult;
    private CheckBox cbExtraOption;
    private RadioGroup rgOptions;
    private Spinner spinnerOptions;
    private Button btnCalc, btnNextPage;
    private GestureDetectorCompat gestureDetector;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        etA = findViewById(R.id.etA);
        etB = findViewById(R.id.etB);
        etX = findViewById(R.id.etX);
        tvResult = findViewById(R.id.tvResult);
        cbExtraOption = findViewById(R.id.cbExtraOption);
        rgOptions = findViewById(R.id.rgOptions);
        spinnerOptions = findViewById(R.id.spinnerOptions);
        btnCalc = findViewById(R.id.btnCalc);
        btnNextPage = findViewById(R.id.btnNextPage);

        // Setup Spinner
        ArrayAdapter<CharSequence> adapter = ArrayAdapter.createFromResource(
                this, R.array.spinner_items, android.R.layout.simple_spinner_item);
        adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
        spinnerOptions.setAdapter(adapter);

        spinnerOptions.setOnItemSelectedListener(new AdapterView.OnItemSelectedListener() {
            @Override
            public void onItemSelected(AdapterView<?> parent, View view, int position, long id) {
                String selected = parent.getItemAtPosition(position).toString();
                Toast.makeText(MainActivity.this, "Выбрано: " + selected, Toast.LENGTH_SHORT).show();
            }

            @Override
            public void onNothingSelected(AdapterView<?> parent) {}
        });

        // CheckBox listener
        cbExtraOption.setOnCheckedChangeListener((buttonView, isChecked) -> {
            String msg = isChecked ? "Дополнительная опция включена" : "Дополнительная опция выключена";
            Toast.makeText(MainActivity.this, msg, Toast.LENGTH_SHORT).show();
        });

        // RadioGroup listener
        rgOptions.setOnCheckedChangeListener((group, checkedId) -> {
            String selected = "";
            if (checkedId == R.id.rbOption1) selected = "Вариант 1";
            else if (checkedId == R.id.rbOption2) selected = "Вариант 2";
            else if (checkedId == R.id.rbOption3) selected = "Вариант 3";
            Toast.makeText(MainActivity.this, "Выбран: " + selected, Toast.LENGTH_SHORT).show();
        });

        // Button listeners
        btnCalc.setOnClickListener(v -> {
            Animation anim = AnimationUtils.loadAnimation(MainActivity.this, android.R.anim.fade_in);
            btnCalc.startAnimation(anim);
            calculate();
        });

        btnNextPage.setOnClickListener(v -> {
            Intent intent = new Intent(MainActivity.this, SecondActivity.class);
            String a = etA.getText().toString().trim();
            String b = etB.getText().toString().trim();
            String x = etX.getText().toString().trim();
            intent.putExtra("param_a", a);
            intent.putExtra("param_b", b);
            intent.putExtra("param_x", x);
            startActivity(intent);
            overridePendingTransition(android.R.anim.slide_in_left, android.R.anim.slide_out_right);
        });

        // Gesture detection
        gestureDetector = new GestureDetectorCompat(this, new GestureDetector.SimpleOnGestureListener() {
            @Override
            public boolean onFling(MotionEvent e1, MotionEvent e2, float velocityX, float velocityY) {
                if (e1 == null || e2 == null) return false;
                float diffX = e2.getX() - e1.getX();
                float diffY = e2.getY() - e1.getY();

                if (Math.abs(diffX) > Math.abs(diffY)) {
                    if (diffX > 100 && Math.abs(velocityX) > 100) {
                        Toast.makeText(MainActivity.this, "Свайп вправо", Toast.LENGTH_SHORT).show();
                        return true;
                    } else if (diffX < -100 && Math.abs(velocityX) > 100) {
                        Intent intent = new Intent(MainActivity.this, SecondActivity.class);
                        startActivity(intent);
                        overridePendingTransition(android.R.anim.slide_in_left, android.R.anim.slide_out_right);
                        return true;
                    }
                }
                return false;
            }

            @Override
            public boolean onDown(MotionEvent e) {
                return true;
            }
        });

        findViewById(R.id.mainLayout).setOnTouchListener((v, event) -> {
            gestureDetector.onTouchEvent(event);
            return true;
        });

        // Set result animation
        Animation resultAnim = AnimationUtils.loadAnimation(this, android.R.anim.fade_in);
        tvResult.startAnimation(resultAnim);
    }

    @Override
    public boolean onTouchEvent(MotionEvent event) {
        gestureDetector.onTouchEvent(event);
        return super.onTouchEvent(event);
    }

    private void calculate() {
        String strA = etA.getText().toString().trim();
        String strB = etB.getText().toString().trim();
        String strX = etX.getText().toString().trim();

        if (strA.isEmpty() || strB.isEmpty() || strX.isEmpty()) {
            tvResult.setText(R.string.error_numbers);
            tvResult.startAnimation(AnimationUtils.loadAnimation(this, android.R.anim.fade_in));
            return;
        }

        double a, b, x;
        try {
            a = Double.parseDouble(strA);
            b = Double.parseDouble(strB);
            x = Double.parseDouble(strX);
        } catch (NumberFormatException e) {
            tvResult.setText(R.string.error_numbers);
            tvResult.startAnimation(AnimationUtils.loadAnimation(this, android.R.anim.fade_in));
            return;
        }

        if (a <= 0 || b <= 0 || x <= 0) {
            tvResult.setText(R.string.error_negative);
            tvResult.startAnimation(AnimationUtils.loadAnimation(this, android.R.anim.fade_in));
            return;
        }

        if (b == 0) {
            tvResult.setText(R.string.error_b_zero);
            tvResult.startAnimation(AnimationUtils.loadAnimation(this, android.R.anim.fade_in));
            return;
        }
        if (x == 0) {
            tvResult.setText(R.string.error_x_zero);
            tvResult.startAnimation(AnimationUtils.loadAnimation(this, android.R.anim.fade_in));
            return;
        }

        double x3 = x * x * x;
        double y = 5 - x3 / b + 7 * a + 10 / x3;

        String result = String.format(getString(R.string.result_format), y);

        if (cbExtraOption.isChecked()) {
            y = y * 1.1;
            result += " (с бонусом 10%)";
        }

        int checkedId = rgOptions.getCheckedRadioButtonId();
        if (checkedId == R.id.rbOption1) y = y * 1.0;
        else if (checkedId == R.id.rbOption2) y = y * 1.5;
        else if (checkedId == R.id.rbOption3) y = y * 2.0;

        int spinnerPos = spinnerOptions.getSelectedItemPosition();
        String[] multipliers = {"1.0", "1.2", "1.5", "2.0"};
        if (spinnerPos >= 0 && spinnerPos < multipliers.length) {
            double mult = Double.parseDouble(multipliers[spinnerPos]);
            y = y * mult;
        }
        result = String.format(getString(R.string.result_format), y);

        tvResult.setText(result);
        Animation anim = AnimationUtils.loadAnimation(this, android.R.anim.fade_in);
        tvResult.startAnimation(anim);
    }
}
