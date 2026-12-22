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
import android.widget.CompoundButton;
import android.widget.ImageView;
import android.widget.RadioButton;
import android.widget.RadioGroup;
import android.widget.Spinner;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.GestureDetectorCompat;

public class SecondActivity extends AppCompatActivity {

    private TextView tvReceivedParams;
    private CheckBox cbExtraOption2;
    private RadioGroup rgOptions2;
    private Spinner spinnerOptions2;
    private Button btnGoBack;
    private ImageView ivLogo;
    private GestureDetectorCompat gestureDetector;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_second);

        tvReceivedParams = findViewById(R.id.tvReceivedParams);
        cbExtraOption2 = findViewById(R.id.cbExtraOption2);
        rgOptions2 = findViewById(R.id.rgOptions2);
        spinnerOptions2 = findViewById(R.id.spinnerOptions2);
        btnGoBack = findViewById(R.id.btnGoBack);
        ivLogo = findViewById(R.id.ivLogo);

        // Get data from intent
        Intent intent = getIntent();
        String a = intent.getStringExtra("param_a");
        String b = intent.getStringExtra("param_b");
        String x = intent.getStringExtra("param_x");

        String paramsText = "Полученные параметры:\na = " + (a != null ? a : "—") + 
                           "\nb = " + (b != null ? b : "—") + 
                           "\nx = " + (x != null ? x : "—");
        tvReceivedParams.setText(paramsText);

        // Setup Spinner
        ArrayAdapter<CharSequence> adapter = ArrayAdapter.createFromResource(
                this, R.array.spinner_items, android.R.layout.simple_spinner_item);
        adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
        spinnerOptions2.setAdapter(adapter);

        spinnerOptions2.setOnItemSelectedListener(new AdapterView.OnItemSelectedListener() {
            @Override
            public void onItemSelected(AdapterView<?> parent, View view, int position, long id) {
                String selected = parent.getItemAtPosition(position).toString();
                Toast.makeText(SecondActivity.this, "Выбрано: " + selected, Toast.LENGTH_SHORT).show();
            }

            @Override
            public void onNothingSelected(AdapterView<?> parent) {}
        });

        // CheckBox listener
        cbExtraOption2.setOnCheckedChangeListener((buttonView, isChecked) -> {
            String msg = isChecked ? "Дополнительная опция включена" : "Дополнительная опция выключена";
            Toast.makeText(SecondActivity.this, msg, Toast.LENGTH_SHORT).show();
        });

        // RadioGroup listener
        rgOptions2.setOnCheckedChangeListener((group, checkedId) -> {
            String selected = "";
            if (checkedId == R.id.rbOption1_2) selected = "Вариант 1";
            else if (checkedId == R.id.rbOption2_2) selected = "Вариант 2";
            else if (checkedId == R.id.rbOption3_2) selected = "Вариант 3";
            Toast.makeText(SecondActivity.this, "Выбран: " + selected, Toast.LENGTH_SHORT).show();
        });

        // Button go back
        btnGoBack.setOnClickListener(v -> {
            Animation anim = AnimationUtils.loadAnimation(SecondActivity.this, android.R.anim.fade_out);
            btnGoBack.startAnimation(anim);
            finish();
            overridePendingTransition(android.R.anim.slide_in_left, android.R.anim.slide_out_right);
        });

        // Logo animation
        Animation logoAnim = AnimationUtils.loadAnimation(this, android.R.anim.fade_in);
        ivLogo.startAnimation(logoAnim);

        // Gesture detection for swipe back
        gestureDetector = new GestureDetectorCompat(this, new GestureDetector.SimpleOnGestureListener() {
            @Override
            public boolean onFling(MotionEvent e1, MotionEvent e2, float velocityX, float velocityY) {
                if (e1 == null || e2 == null) return false;
                float diffX = e2.getX() - e1.getX();
                float diffY = e2.getY() - e1.getY();

                if (Math.abs(diffX) > Math.abs(diffY)) {
                    if (diffX > 100 && Math.abs(velocityX) > 100) {
                        // Swipe right - go back
                        finish();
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

        findViewById(R.id.secondLayout).setOnTouchListener((v, event) -> {
            gestureDetector.onTouchEvent(event);
            return true;
        });
    }

    @Override
    public boolean onTouchEvent(MotionEvent event) {
        gestureDetector.onTouchEvent(event);
        return super.onTouchEvent(event);
    }
}
